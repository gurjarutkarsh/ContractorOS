package com.contractoros.tender_assistant.repository;

import com.contractoros.tender_assistant.entity.SavedTender;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface SavedTenderRepository extends JpaRepository<SavedTender, Long> {

    boolean existsByContractorIdAndTenderId(Long contractorId, Long tenderId);

    Optional<SavedTender> findByContractorIdAndTenderId(Long contractorId, Long tenderId);

    @Query("SELECT st FROM SavedTender st JOIN FETCH st.tender t JOIN FETCH t.workCategory WHERE st.contractor.id = :contractorId")
    List<SavedTender> findAllByContractorIdWithTender(Long contractorId);
}