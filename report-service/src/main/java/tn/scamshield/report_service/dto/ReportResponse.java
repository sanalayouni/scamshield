package tn.scamshield.report_service.dto;

import java.time.LocalDateTime;
import tn.scamshield.report_service.model.*;

public record ReportResponse(TargetType targetType, String target, Category category,
                             String description, LocalDateTime createdAt) {
}