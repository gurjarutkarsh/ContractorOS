package com.contractoros.tender_assistant.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class TenderMatchResponse {

    private TenderResponse tender;
    private int matchScore;
    private String matchSummary;
}