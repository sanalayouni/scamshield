package tn.scamshield.alert_service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.scamshield.alert_service.model.Alert;

public interface AlertRepository extends JpaRepository<Alert, Long> {}