package com.contractoros.tender_assistant.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class ContractorProfileRequest {

    @NotBlank(message = "Company name is required")
    private String companyName;

    @NotBlank(message = "District is required")
    private String district;

    @NotBlank(message = "Contractor class is required")
    private String contractorClass;

    @NotNull(message = "Max tender value is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Max tender value must be greater than 0")
    private BigDecimal maxTenderValue;
}