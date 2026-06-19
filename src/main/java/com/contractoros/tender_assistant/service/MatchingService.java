package com.contractoros.tender_assistant.service;

import com.contractoros.tender_assistant.dto.TenderMatchResponse;
import com.contractoros.tender_assistant.dto.TenderResponse;
import com.contractoros.tender_assistant.entity.ContractorProfile;
import com.contractoros.tender_assistant.entity.Tender;
import com.contractoros.tender_assistant.exception.ResourceNotFoundException;
import com.contractoros.tender_assistant.repository.ContractorProfileRepository;
import com.contractoros.tender_assistant.repository.TenderRepository;
import com.contractoros.tender_assistant.repository.TenderSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.contractoros.tender_assistant.repository.UserRepository;
import com.contractoros.tender_assistant.entity.User;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MatchingService {

    private final TenderRepository tenderRepository;
    private final ContractorProfileRepository profileRepository;
    private final UserRepository userRepository;

    private static final int DISTRICT_SCORE = 30;
    private static final int CLASS_SCORE = 25;
    private static final int BUDGET_SCORE = 15;

    @Transactional(readOnly = true)
    public List<TenderMatchResponse> getMatchedTenders() {
        User currentUser = getCurrentUser();

        ContractorProfile profile = profileRepository
                .findByUserId(currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Please create your contractor profile first"));

        List<Tender> tenders = tenderRepository.findAll(Specification.where(null));

        return tenders.stream()
                .map(tender -> scoreMatch(tender, profile))
                .sorted((a, b) -> Integer.compare(b.getMatchScore(), a.getMatchScore()))
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<TenderMatchResponse> getRecommendedTenders() {
        User currentUser = getCurrentUser();

        ContractorProfile profile = profileRepository
                .findByUserId(currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Please create your contractor profile first"));

        List<Tender> tenders = tenderRepository.findAll(Specification.where(null));

        return tenders.stream()
                .map(tender -> scoreMatch(tender, profile))
                .filter(match -> match.getMatchScore() >= 40)
                .sorted((a, b) -> Integer.compare(b.getMatchScore(), a.getMatchScore()))
                .collect(Collectors.toList());
    }

    private TenderMatchResponse scoreMatch(Tender tender, ContractorProfile profile) {
        int score = 0;
        StringBuilder summary = new StringBuilder();

        // District match
        boolean districtMatch = tender.getDistrict()
                .equalsIgnoreCase(profile.getDistrict());
        if (districtMatch) {
            score += DISTRICT_SCORE;
            summary.append("District: ✓");
        } else {
            summary.append("District: ✗");
        }

        // Contractor class match
        boolean classMatch = tender.getContractorClassRequired()
                .equalsIgnoreCase(profile.getContractorClass());
        if (classMatch) {
            score += CLASS_SCORE;
            summary.append(", Class: ✓");
        } else {
            summary.append(", Class: ✗");
        }

        // Budget match
        boolean budgetMatch = tender.getEstimatedCost()
                .compareTo(profile.getMaxTenderValue()) <= 0;
        if (budgetMatch) {
            score += BUDGET_SCORE;
            summary.append(", Budget: ✓");
        } else {
            summary.append(", Budget: ✗");
        }

        TenderResponse tenderResponse = toResponse(tender);
        return new TenderMatchResponse(tenderResponse, score, summary.toString());
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication()
                .getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Authenticated user not found"));
    }

    private TenderResponse toResponse(Tender tender) {
        return new TenderResponse(
                tender.getId(),
                tender.getTenderRefId(),
                tender.getTitle(),
                tender.getDepartment(),
                tender.getDistrict(),
                tender.getWorkCategory().getId(),
                tender.getWorkCategory().getName(),
                tender.getEstimatedCost(),
                tender.getEmd(),
                tender.getStartDate(),
                tender.getSubmissionDeadline(),
                tender.getContractorClassRequired(),
                tender.getSourceUrl(),
                tender.getDocumentUrl(),
                tender.getCreatedAt()
        );
    }
}