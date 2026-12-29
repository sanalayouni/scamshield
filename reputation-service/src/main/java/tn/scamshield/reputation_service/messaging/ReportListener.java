package tn.scamshield.reputation_service.messaging;

import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;
import tn.scamshield.reputation_service.model.*;
import tn.scamshield.reputation_service.repository.ReputationRepository;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
@Component
@RequiredArgsConstructor
public class ReportListener {

    private final ReputationRepository repository;
    private final RabbitTemplate rabbitTemplate;
    @RabbitListener(queues = RabbitConfig.QUEUE)
    public void onReport(ReportCreatedEvent event) {
        TargetType type = TargetType.valueOf(event.targetType());
        Reputation r = repository.findByTargetTypeAndTarget(type, event.target())
                .orElseGet(Reputation::new);
        r.setTargetType(type);
        r.setTarget(event.target());
        r.setReportCount(r.getReportCount() + 1);
        r.setRiskLevel(r.getReportCount() >= 3 ? RiskLevel.DANGEROUS : RiskLevel.SUSPICIOUS);
        r.setUpdatedAt(LocalDateTime.now());
        repository.save(r);
        if (r.getReportCount() == 3) {
        rabbitTemplate.convertAndSend(RabbitConfig.DANGER_QUEUE,
            new TargetDangerousEvent(event.targetType(), event.target()));
}
    }
}