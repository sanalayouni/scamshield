package tn.scamshield.report_service.dto;

import jakarta.validation.constraints.*;
import tn.scamshield.report_service.model.*;

public record ReportRequest(
        @NotNull TargetType targetType,
        @NotBlank @Size(max = 255) String target,
        @NotNull Category category,
        @NotBlank @Size(max = 500) String description) {
}