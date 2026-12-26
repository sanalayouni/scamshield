package tn.scamshield.report_service.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.scamshield.report_service.model.*;

public interface ReportRepository extends JpaRepository<Report, Long> {
    boolean existsByReporterIdAndTargetTypeAndTarget(String reporterId, TargetType targetType, String target);
    List<Report> findByReporterId(String reporterId);
List<Report> findByTargetTypeAndTarget(TargetType targetType, String target);}
