package tn.scamshield.report_service.service;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import tn.scamshield.report_service.dto.*;
import tn.scamshield.report_service.model.*;
import tn.scamshield.report_service.repository.ReportRepository;
import tn.scamshield.report_service.client.ReputationClient;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import tn.scamshield.report_service.messaging.*;
@Service
@RequiredArgsConstructor
public class ReportService {

    private final ReportRepository repository;
    private final RabbitTemplate rabbitTemplate;
    private final ReputationClient reputationClient;
    public ReportResponse create(ReportRequest request, String userId) {
        String target = normalize(request.targetType(), request.target());
        if (repository.existsByReporterIdAndTargetTypeAndTarget(userId, request.targetType(), target)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "You already reported this target");
        }
        Report report = new Report();
        report.setTargetType(request.targetType());
        report.setTarget(target);
        report.setCategory(request.category());
        report.setDescription(request.description());
        report.setReporterId(userId);
        Report saved = repository.save(report);
rabbitTemplate.convertAndSend(RabbitConfig.QUEUE,
        new ReportCreatedEvent(saved.getTargetType().name(), saved.getTarget()));
return toResponse(saved);
    }

    public List<ReportResponse> findMine(String userId) {
        return repository.findByReporterId(userId).stream().map(this::toResponse).toList();
    }

    private String normalize(TargetType type, String target) {
        if (type == TargetType.PHONE) {
            return target.replaceAll("[\\s-]", "");
        }
        return target.trim().toLowerCase();
    }

    private ReportResponse toResponse(Report r) {
        return new ReportResponse(r.getTargetType(), r.getTarget(), r.getCategory(),
                r.getDescription(), r.getCreatedAt());
    }
    public CheckResponse check(TargetType type, String target) {
    String clean = normalize(type, target);
    ReputationResponse reputation = reputationClient.get(type, clean);
    var reports = repository.findByTargetTypeAndTarget(type, clean)
            .stream().map(this::toResponse).toList();
    return new CheckResponse(clean, reputation.riskLevel(), reputation.reportCount(), reports);
}
}