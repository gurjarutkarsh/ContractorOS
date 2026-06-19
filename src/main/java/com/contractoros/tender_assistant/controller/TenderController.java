package com.contractoros.tender_assistant.controller;

import com.contractoros.tender_assistant.dto.TenderRequest;
import com.contractoros.tender_assistant.dto.TenderResponse;
import com.contractoros.tender_assistant.service.TenderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/tenders")
@RequiredArgsConstructor
public class TenderController {

    private final TenderService tenderService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TenderResponse> createTender(
            @Valid @RequestBody TenderRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(tenderService.createTender(request));
    }


    @GetMapping
    public ResponseEntity<List<TenderResponse>> getAllTenders(
            @RequestParam(required = false) String district,
            @RequestParam(required = false) Long workCategoryId,
            @RequestParam(required = false) String contractorClass,
            @RequestParam(required = false) BigDecimal maxCost) {
        return ResponseEntity.ok(
                tenderService.getAllTenders(district, workCategoryId, contractorClass, maxCost));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TenderResponse> getTenderById(@PathVariable Long id) {
        return ResponseEntity.ok(tenderService.getTenderById(id));
    }
    @GetMapping("/expiring-soon")
    public ResponseEntity<List<TenderResponse>> getExpiringSoon(
            @RequestParam(defaultValue = "7") int days) {
        return ResponseEntity.ok(tenderService.getExpiringSoon(days));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TenderResponse> updateTender(
            @PathVariable Long id,
            @Valid @RequestBody TenderRequest request) {
        return ResponseEntity.ok(tenderService.updateTender(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteTender(@PathVariable Long id) {
        tenderService.deleteTender(id);
        return ResponseEntity.noContent().build();
    }
}
