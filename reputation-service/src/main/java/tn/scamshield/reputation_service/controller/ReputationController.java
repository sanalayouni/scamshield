package tn.scamshield.reputation_service.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import tn.scamshield.reputation_service.dto.ReputationResponse;
import tn.scamshield.reputation_service.model.TargetType;
import tn.scamshield.reputation_service.service.ReputationService;

@RestController
@RequiredArgsConstructor
public class ReputationController {

    private final ReputationService service;

    @GetMapping("/reputations")
    public ReputationResponse get(@RequestParam("type") TargetType type,
                                  @RequestParam("target") String target) {
        return service.find(type, target);
    }
}