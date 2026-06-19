package com.contractoros.tender_assistant.controller;

import com.contractoros.tender_assistant.dto.TenderResponse;
import com.contractoros.tender_assistant.service.SavedTenderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/saved-tenders")
@RequiredArgsConstructor
public class SavedTenderController {

    private final SavedTenderService savedTenderService;

    @PostMapping("/{tenderId}")
    public ResponseEntity<TenderResponse> saveTender(@PathVariable Long tenderId) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedTenderService.saveTender(tenderId));
    }

    @GetMapping
    public ResponseEntity<List<TenderResponse>> getSavedTenders() {
        return ResponseEntity.ok(savedTenderService.getSavedTenders());
    }

    @DeleteMapping("/{tenderId}")
    public ResponseEntity<Void> unsaveTender(@PathVariable Long tenderId) {
        savedTenderService.unsaveTender(tenderId);
        return ResponseEntity.noContent().build();
    }
}