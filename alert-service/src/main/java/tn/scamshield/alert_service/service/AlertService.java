package tn.scamshield.alert_service.service;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import tn.scamshield.alert_service.model.Alert;
import tn.scamshield.alert_service.repository.AlertRepository;

@Service
@RequiredArgsConstructor
public class AlertService {
    private final AlertRepository repository;

    public List<Alert> findAll() {
        return repository.findAll();
    }
}