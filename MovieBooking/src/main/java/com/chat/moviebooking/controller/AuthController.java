package com.chat.moviebooking.controller;

import com.chat.moviebooking.dto.request.ForgotPasswordRequest;
import com.chat.moviebooking.dto.request.LoginRequest;
import com.chat.moviebooking.dto.request.RegisterRequest;
import com.chat.moviebooking.dto.request.ResetPasswordRequest;
import com.chat.moviebooking.dto.response.ApiResponse;
import com.chat.moviebooking.dto.response.AuthResponse;
import com.chat.moviebooking.services.AuthService;
import com.chat.moviebooking.services.PasswordResetService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.apache.coyote.Response;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final PasswordResetService passwordResetService;

    // POST /api/auth/register
    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request){
        AuthResponse data = authService.register(request);
        return ResponseEntity.ok(ApiResponse.success("Registered Successfully", data));
    }

    // POST /api/auth/login
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request){
        AuthResponse data = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success("Login Successfully", data));
    }

    // POST /api/auth/forgot-password
    // Generates a 6-digit OTP and prints it to the console (dev mode)
    @PostMapping("/forgot-password")
    public ResponseEntity<ApiResponse<Void>> forgotPassword(@Valid @RequestBody ForgotPasswordRequest request){
        // Always return success — don't reveal if email exists
        passwordResetService.sendOtp(request);
        return ResponseEntity.ok(ApiResponse.success(
                "If this email is registered, an OTP has been sent.", null));
    }

    // POST /api/auth/reset-password
    // Verifies OTP and updates password
    @PostMapping("/reset-password")
    public ResponseEntity<ApiResponse<Void>> resetPassword(
            @Valid @RequestBody ResetPasswordRequest request) {
        passwordResetService.resetPassword(request);
        return ResponseEntity.ok(ApiResponse.success("Password reset successful. Please login.", null));
    }

}
