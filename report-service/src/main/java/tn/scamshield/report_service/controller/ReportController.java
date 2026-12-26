package tn.scamshield.report_service.controller;

import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import tn.scamshield.report_service.dto.*;
import tn.scamshield.report_service.service.ReportService;

@RestController
@RequestMapping("/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService service;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ReportResponse create(@Valid @RequestBody ReportRequest request,
                                 @RequestHeader("X-User-Id") String userId) {
        return service.create(request, userId);
    }

    @GetMapping("/mine")
    public List<ReportResponse> mine(@RequestHeader("X-User-Id") String userId) {
        return service.findMine(userId);
    }
    @GetMapping("/check")
public CheckResponse check(@RequestParam("type") tn.scamshield.report_service.model.TargetType type,
                           @RequestParam("target") String target) {
    return service.check(type, target);
}
}