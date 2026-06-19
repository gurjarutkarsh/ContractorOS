package com.contractoros.tender_assistant.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
public class TenderRequest {

    @NotBlank(message = "Tender reference ID is required")
    private String tenderRefId;

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Department is required")
    private String department;

    @NotBlank(message = "District is required")
    private String district;

    @NotNull(message = "Work category ID is required")
    private Long workCategoryId;

    @NotNull(message = "Estimated cost is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Estimated cost must be greater than 0")
    private BigDecimal estimatedCost;

    @NotNull(message = "EMD is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "EMD must be greater than 0")
    private BigDecimal emd;

    @NotNull(message = "Start date is required")
    private LocalDate startDate;

    @NotNull(message = "Submission deadline is required")
    private LocalDate submissionDeadline;

    @NotBlank(message = "Contractor class is required")
    private String contractorClassRequired;

    private String sourceUrl;
    private String documentUrl;
}