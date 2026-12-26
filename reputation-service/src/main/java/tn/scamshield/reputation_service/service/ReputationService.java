package tn.scamshield.reputation_service.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import tn.scamshield.reputation_service.dto.ReputationResponse;
import tn.scamshield.reputation_service.model.*;
import tn.scamshield.reputation_service.repository.ReputationRepository;

@Service
@RequiredArgsConstructor
public class ReputationService {

    private final ReputationRepository repository;

    public ReputationResponse find(TargetType type, String target) {
        return repository.findByTargetTypeAndTarget(type, target)
                .map(r -> new ReputationResponse(r.getReportCount(), r.getRiskLevel()))
                .orElse(new ReputationResponse(0, RiskLevel.NO_REPORTS));
    }
}