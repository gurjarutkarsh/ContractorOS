package com.contractoros.tender_assistant.controller;

import com.contractoros.tender_assistant.dto.TenderMatchResponse;
import com.contractoros.tender_assistant.service.MatchingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/match")
@RequiredArgsConstructor
public class MatchingController {

    private final MatchingService matchingService;

    @GetMapping("/all")
    public ResponseEntity<List<TenderMatchResponse>> getAllScored() {
        return ResponseEntity.ok(matchingService.getMatchedTenders());
    }

    @GetMapping("/recommended")
    public ResponseEntity<List<TenderMatchResponse>> getRecommended() {
        return ResponseEntity.ok(matchingService.getRecommendedTenders());
    }
}