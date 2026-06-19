package com.contractoros.tender_assistant.controller;

import com.contractoros.tender_assistant.dto.ContractorProfileRequest;
import com.contractoros.tender_assistant.dto.ContractorProfileResponse;
import com.contractoros.tender_assistant.service.ContractorProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class ContractorProfileController {

    private final ContractorProfileService profileService;

    @PostMapping
    public ResponseEntity<ContractorProfileResponse> createProfile(
            @Valid @RequestBody ContractorProfileRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(profileService.createProfile(request));
    }

    @GetMapping
    public ResponseEntity<ContractorProfileResponse> getMyProfile() {
        return ResponseEntity.ok(profileService.getMyProfile());
    }

    @PutMapping
    public ResponseEntity<ContractorProfileResponse> updateProfile(
            @Valid @RequestBody ContractorProfileRequest request) {
        return ResponseEntity.ok(profileService.updateProfile(request));
    }
}