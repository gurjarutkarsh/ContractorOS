package com.contractoros.tender_assistant.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class TenderResponse {

    private Long id;
    private String tenderRefId;
    private String title;
    private String department;
    private String district;
    private Long workCategoryId;
    private String workCategoryName;
    private BigDecimal estimatedCost;
    private BigDecimal emd;
    private LocalDate startDate;
    private LocalDate submissionDeadline;
    private String contractorClassRequired;
    private String sourceUrl;
    private String documentUrl;
    private LocalDateTime createdAt;
}