package tn.scamshield.report_service.dto;

import java.util.List;

public record CheckResponse(String target, String riskLevel, int reportCount,
                            List<ReportResponse> reports) {}