package com.contractoros.tender_assistant.service;

import com.contractoros.tender_assistant.dto.TenderResponse;
import com.contractoros.tender_assistant.entity.ContractorProfile;
import com.contractoros.tender_assistant.entity.SavedTender;
import com.contractoros.tender_assistant.entity.Tender;
import com.contractoros.tender_assistant.entity.User;
import com.contractoros.tender_assistant.exception.DuplicateResourceException;
import com.contractoros.tender_assistant.exception.ResourceNotFoundException;
import com.contractoros.tender_assistant.repository.ContractorProfileRepository;
import com.contractoros.tender_assistant.repository.SavedTenderRepository;
import com.contractoros.tender_assistant.repository.TenderRepository;
import com.contractoros.tender_assistant.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SavedTenderService {

    private final SavedTenderRepository savedTenderRepository;
    private final TenderRepository tenderRepository;
    private final ContractorProfileRepository profileRepository;
    private final UserRepository userRepository;

    public TenderResponse saveTender(Long tenderId) {
        User currentUser = getCurrentUser();
        ContractorProfile profile = getProfile(currentUser);
        Tender tender = tenderRepository.findByIdWithCategory(tenderId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Tender not found with id: " + tenderId));

        if (savedTenderRepository.existsByContractorIdAndTenderId(
                profile.getId(), tenderId)) {
            throw new DuplicateResourceException("Tender already saved");
        }

        SavedTender savedTender = new SavedTender();
        savedTender.setContractor(profile);
        savedTender.setTender(tender);
        savedTenderRepository.save(savedTender);

        return toResponse(tender);
    }

    @Transactional(readOnly = true)
    public List<TenderResponse> getSavedTenders() {
        User currentUser = getCurrentUser();
        ContractorProfile profile = getProfile(currentUser);

        return savedTenderRepository
                .findAllByContractorIdWithTender(profile.getId())
                .stream()
                .map(st -> toResponse(st.getTender()))
                .collect(Collectors.toList());
    }

    public void unsaveTender(Long tenderId) {
        User currentUser = getCurrentUser();
        ContractorProfile profile = getProfile(currentUser);

        SavedTender savedTender = savedTenderRepository
                .findByContractorIdAndTenderId(profile.getId(), tenderId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Saved tender not found"));

        savedTenderRepository.delete(savedTender);
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Authenticated user not found"));
    }

    private ContractorProfile getProfile(User user) {
        return profileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Please create your contractor profile first"));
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