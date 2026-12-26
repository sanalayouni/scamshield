package tn.scamshield.reputation_service.messaging;

public record ReportCreatedEvent(String targetType, String target) {}