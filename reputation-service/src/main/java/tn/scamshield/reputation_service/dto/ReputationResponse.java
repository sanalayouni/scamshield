package tn.scamshield.reputation_service.dto;

import tn.scamshield.reputation_service.model.RiskLevel;

public record ReputationResponse(int reportCount, RiskLevel riskLevel) {}