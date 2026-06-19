package com.contractoros.tender_assistant.service;
import com.contractoros.tender_assistant.exception.DuplicateResourceException;
import com.contractoros.tender_assistant.exception.ResourceNotFoundException;
import com.contractoros.tender_assistant.dto.ContractorProfileRequest;
import com.contractoros.tender_assistant.dto.ContractorProfileResponse;
import com.contractoros.tender_assistant.entity.ContractorProfile;
import com.contractoros.tender_assistant.entity.User;
import com.contractoros.tender_assistant.repository.ContractorProfileRepository;
import com.contractoros.tender_assistant.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ContractorProfileService {

    private final ContractorProfileRepository profileRepository;
    private final UserRepository userRepository;

    public ContractorProfileResponse createProfile(ContractorProfileRequest request) {
        User currentUser = getCurrentUser();

        if (profileRepository.existsByUserId(currentUser.getId())) {
            throw new DuplicateResourceException("Profile already exists for this user");

        }

        ContractorProfile profile = new ContractorProfile();
        profile.setUser(currentUser);
        profile.setCompanyName(request.getCompanyName());
        profile.setDistrict(request.getDistrict());
        profile.setContractorClass(request.getContractorClass());
        profile.setMaxTenderValue(request.getMaxTenderValue());

        ContractorProfile saved = profileRepository.save(profile);
        return toResponse(saved, currentUser.getEmail());

    }

    public ContractorProfileResponse getMyProfile() {
        User currentUser = getCurrentUser();

        ContractorProfile profile = profileRepository
                .findByUserId(currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Contractor profile not found"));

        return toResponse(profile, currentUser.getEmail());
    }

    public ContractorProfileResponse updateProfile(ContractorProfileRequest request) {
        User currentUser = getCurrentUser();

        ContractorProfile profile = profileRepository
                .findByUserId(currentUser.getId())
                .orElseThrow(() ->new ResourceNotFoundException("Contractor profile not found"));

        profile.setCompanyName(request.getCompanyName());
        profile.setDistrict(request.getDistrict());
        profile.setContractorClass(request.getContractorClass());
        profile.setMaxTenderValue(request.getMaxTenderValue());

        ContractorProfile saved = profileRepository.save(profile);
        return toResponse(saved, currentUser.getEmail());
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalStateException("Authenticated user not found"));
    }

    private ContractorProfileResponse toResponse(ContractorProfile profile, String email) {
        return new ContractorProfileResponse(
                profile.getId(),
                email,
                profile.getCompanyName(),
                profile.getDistrict(),
                profile.getContractorClass(),
                profile.getMaxTenderValue(),
                profile.getCreatedAt(),
                profile.getUpdatedAt()
        );
    }
}