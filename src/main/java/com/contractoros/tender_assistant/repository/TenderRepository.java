package com.contractoros.tender_assistant.repository;

import com.contractoros.tender_assistant.entity.Tender;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface TenderRepository extends JpaRepository<Tender, Long> ,
        JpaSpecificationExecutor<Tender>{


    boolean existsByTenderRefId(String tenderRefId);

    Optional<Tender> findByTenderRefId(String tenderRefId);

    @Query("SELECT t FROM Tender t JOIN FETCH t.workCategory")
    List<Tender> findAllWithCategory();

    @Query("SELECT t FROM Tender t JOIN FETCH t.workCategory WHERE t.id = :id")
    Optional<Tender> findByIdWithCategory(Long id);

    @Query("SELECT t FROM Tender t JOIN FETCH t.workCategory WHERE t.submissionDeadline BETWEEN :today AND :endDate")
    List<Tender> findExpiringSoon(
            @Param("today") java.time.LocalDate today,
            @Param("endDate") java.time.LocalDate endDate);
}