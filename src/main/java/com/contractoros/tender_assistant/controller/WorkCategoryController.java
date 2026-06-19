package com.contractoros.tender_assistant.controller;

import com.contractoros.tender_assistant.dto.WorkCategoryResponse;
import com.contractoros.tender_assistant.repository.WorkCategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/work-categories")
@RequiredArgsConstructor
public class WorkCategoryController {

    private final WorkCategoryRepository workCategoryRepository;

    @GetMapping
    public ResponseEntity<List<WorkCategoryResponse>> getAll() {
        List<WorkCategoryResponse> categories = workCategoryRepository.findAll()
                .stream()
                .map(wc -> new WorkCategoryResponse(wc.getId(), wc.getName()))
                .collect(Collectors.toList());
        return ResponseEntity.ok(categories);
    }
}