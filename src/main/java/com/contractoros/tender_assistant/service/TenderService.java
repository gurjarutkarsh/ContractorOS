package com.contractoros.tender_assistant.service;

import com.contractoros.tender_assistant.dto.TenderRequest;
import com.contractoros.tender_assistant.dto.TenderResponse;
import com.contractoros.tender_assistant.entity.Tender;
import com.contractoros.tender_assistant.entity.WorkCategory;
import com.contractoros.tender_assistant.exception.DuplicateResourceException;
import com.contractoros.tender_assistant.exception.ResourceNotFoundException;
import com.contractoros.tender_assistant.repository.TenderRepository;
import com.contractoros.tender_assistant.repository.TenderSpecification;
import com.contractoros.tender_assistant.repository.WorkCategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TenderService {

    private final TenderRepository tenderRepository;
    private final WorkCategoryRepository workCategoryRepository;

    public TenderResponse createTender(TenderRequest request) {
        if (tenderRepository.existsByTenderRefId(request.getTenderRefId())) {
            throw new DuplicateResourceException(
                    "Tender already exists with ref ID: " + request.getTenderRefId());
        }

        WorkCategory workCategory = workCategoryRepository
                .findById(request.getWorkCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Work category not found with id: " + request.getWorkCategoryId()));

        Tender tender = new Tender();
        tender.setTenderRefId(request.getTenderRefId());
        tender.setTitle(request.getTitle());
        tender.setDepartment(request.getDepartment());
        tender.setDistrict(request.getDistrict());
        tender.setWorkCategory(workCategory);
        tender.setEstimatedCost(request.getEstimatedCost());
        tender.setEmd(request.getEmd());
        tender.setStartDate(request.getStartDate());
        tender.setSubmissionDeadline(request.getSubmissionDeadline());
        tender.setContractorClassRequired(request.getContractorClassRequired());
        tender.setSourceUrl(request.getSourceUrl());
        tender.setDocumentUrl(request.getDocumentUrl());

        Tender saved = tenderRepository.save(tender);
        return toResponse(saved);
    }
    @Transactional(readOnly = true)
    public List<TenderResponse> getAllTenders(
            String district,
            Long workCategoryId,
            String contractorClass,
            BigDecimal maxCost) {

        Specification<Tender> spec = Specification
                .where(TenderSpecification.hasDistrict(district))
                .and(TenderSpecification.hasWorkCategory(workCategoryId))
                .and(TenderSpecification.hasContractorClass(contractorClass))
                .and(TenderSpecification.hasMaxCostLessThanOrEqual(maxCost));

        return tenderRepository.findAll(spec)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }
    @Transactional(readOnly = true)
    public List<TenderResponse> getExpiringSoon(int days) {
        LocalDate today = LocalDate.now();
        LocalDate endDate = today.plusDays(days);
        return tenderRepository.findExpiringSoon(today, endDate)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public TenderResponse getTenderById(Long id) {
        Tender tender = tenderRepository.findByIdWithCategory(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Tender not found with id: " + id));
        return toResponse(tender);
    }

    public TenderResponse updateTender(Long id, TenderRequest request) {
        Tender tender = tenderRepository.findByIdWithCategory(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Tender not found with id: " + id));

        WorkCategory workCategory = workCategoryRepository
                .findById(request.getWorkCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Work category not found with id: " + request.getWorkCategoryId()));

        tender.setTitle(request.getTitle());
        tender.setDepartment(request.getDepartment());
        tender.setDistrict(request.getDistrict());
        tender.setWorkCategory(workCategory);
        tender.setEstimatedCost(request.getEstimatedCost());
        tender.setEmd(request.getEmd());
        tender.setStartDate(request.getStartDate());
        tender.setSubmissionDeadline(request.getSubmissionDeadline());
        tender.setContractorClassRequired(request.getContractorClassRequired());
        tender.setSourceUrl(request.getSourceUrl());
        tender.setDocumentUrl(request.getDocumentUrl());

        Tender saved = tenderRepository.save(tender);
        return toResponse(saved);
    }

    public void deleteTender(Long id) {
        if (!tenderRepository.existsById(id)) {
            throw new ResourceNotFoundException("Tender not found with id: " + id);
        }
        tenderRepository.deleteById(id);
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