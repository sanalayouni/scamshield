package tn.scamshield.report_service.messaging;

public record ReportCreatedEvent(String targetType, String target) {}