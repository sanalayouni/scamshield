package tn.scamshield.alert_service.controller;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import tn.scamshield.alert_service.model.Alert;
import tn.scamshield.alert_service.service.AlertService;

@RestController
@RequiredArgsConstructor
public class AlertController {
    private final AlertService service;

    @GetMapping("/alerts")
    public List<Alert> all() {
        return service.findAll();
    }
}