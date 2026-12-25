package tn.scamshield.report_service.service;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import tn.scamshield.report_service.dto.*;
import tn.scamshield.report_service.model.*;
import tn.scamshield.report_service.repository.ReportRepository;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final ReportRepository repository;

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
        return toResponse(repository.save(report));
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
}