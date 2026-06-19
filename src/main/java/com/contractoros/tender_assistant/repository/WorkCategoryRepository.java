package com.contractoros.tender_assistant.repository;

import com.contractoros.tender_assistant.entity.WorkCategory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface WorkCategoryRepository extends JpaRepository<WorkCategory, Long> {
    Optional<WorkCategory> findByName(String name);
}