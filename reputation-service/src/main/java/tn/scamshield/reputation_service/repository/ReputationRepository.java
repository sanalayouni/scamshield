package tn.scamshield.reputation_service.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import tn.scamshield.reputation_service.model.*;

public interface ReputationRepository extends JpaRepository<Reputation, Long> {
    Optional<Reputation> findByTargetTypeAndTarget(TargetType targetType, String target);
}