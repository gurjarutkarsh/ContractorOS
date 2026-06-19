package com.contractoros.tender_assistant.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class ContractorProfileResponse {

    private Long id;
    private String email;
    private String companyName;
    private String district;
    private String contractorClass;
    private BigDecimal maxTenderValue;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}