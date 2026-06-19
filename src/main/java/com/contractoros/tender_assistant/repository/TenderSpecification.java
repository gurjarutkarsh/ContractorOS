package com.contractoros.tender_assistant.repository;

import com.contractoros.tender_assistant.entity.Tender;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;

public class TenderSpecification {

    public static Specification<Tender> hasDistrict(String district) {
        return (root, query, cb) ->
                district == null ? null :
                        cb.equal(cb.lower(root.get("district")),
                                district.toLowerCase());
    }

    public static Specification<Tender> hasWorkCategory(Long workCategoryId) {
        return (root, query, cb) ->
                workCategoryId == null ? null :
                        cb.equal(root.get("workCategory").get("id"), workCategoryId);
    }

    public static Specification<Tender> hasContractorClass(String contractorClass) {
        return (root, query, cb) ->
                contractorClass == null ? null :
                        cb.equal(root.get("contractorClassRequired"), contractorClass);
    }

    public static Specification<Tender> hasMaxCostLessThanOrEqual(BigDecimal maxCost) {
        return (root, query, cb) ->
                maxCost == null ? null :
                        cb.lessThanOrEqualTo(root.get("estimatedCost"), maxCost);
    }
}