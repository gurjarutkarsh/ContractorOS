package com.contractoros.tender_assistant.dto;

import com.contractoros.tender_assistant.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class AuthResponse {

    private String token;
    private String email;
    private Role role;
}
