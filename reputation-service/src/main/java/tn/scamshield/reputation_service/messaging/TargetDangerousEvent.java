package tn.scamshield.reputation_service.messaging;

public record TargetDangerousEvent(String targetType, String target) {}