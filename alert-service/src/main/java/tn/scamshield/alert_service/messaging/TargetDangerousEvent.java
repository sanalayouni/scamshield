package tn.scamshield.alert_service.messaging;

public record TargetDangerousEvent(String targetType, String target) {}