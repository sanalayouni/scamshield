package tn.scamshield.report_service.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "reports")
@Getter @Setter @NoArgsConstructor
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private TargetType targetType;

    private String target;

    @Enumerated(EnumType.STRING)
    private Category category;

    private String description;
    private String reporterId;
    private LocalDateTime createdAt = LocalDateTime.now();
}
