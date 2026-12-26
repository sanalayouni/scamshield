package tn.scamshield.report_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;
import tn.scamshield.report_service.dto.ReputationResponse;
import tn.scamshield.report_service.model.TargetType;

@FeignClient(name = "reputation-service", url = "${reputation.url}")
public interface ReputationClient {

    @GetMapping("/reputations")
    ReputationResponse get(@RequestParam("type") TargetType type,
                           @RequestParam("target") String target);
}