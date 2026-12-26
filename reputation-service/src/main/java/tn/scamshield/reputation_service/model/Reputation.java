package tn.scamshield.reputation_service.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "reputations")
@Getter @Setter @NoArgsConstructor
public class Reputation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private TargetType targetType;

    private String target;
    private int reportCount;

    @Enumerated(EnumType.STRING)
    private RiskLevel riskLevel;

    private LocalDateTime updatedAt = LocalDateTime.now();
}