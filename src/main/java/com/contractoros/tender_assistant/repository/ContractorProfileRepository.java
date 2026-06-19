package com.contractoros.tender_assistant.repository;

import com.contractoros.tender_assistant.entity.ContractorProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ContractorProfileRepository extends JpaRepository<ContractorProfile, Long> {

    Optional<ContractorProfile> findByUserId(Long userId);

    boolean existsByUserId(Long userId);
}