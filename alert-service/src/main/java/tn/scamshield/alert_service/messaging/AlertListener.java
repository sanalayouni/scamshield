package tn.scamshield.alert_service.messaging;

import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;
import tn.scamshield.alert_service.model.Alert;
import tn.scamshield.alert_service.repository.AlertRepository;

@Component
@RequiredArgsConstructor
public class AlertListener {
    private final AlertRepository repository;

    @RabbitListener(queues = RabbitConfig.DANGER_QUEUE)
    public void onDanger(TargetDangerousEvent event) {
        Alert alert = new Alert();
        alert.setTargetType(event.targetType());
        alert.setTarget(event.target());
        alert.setMessage(event.target() + " is now marked DANGEROUS");
        repository.save(alert);
    }
}