package com.chat.moviebooking.services;

import com.chat.moviebooking.dto.request.ForgotPasswordRequest;
import com.chat.moviebooking.dto.request.ResetPasswordRequest;
import com.chat.moviebooking.entity.PasswordResetToken;
import com.chat.moviebooking.entity.User;
import com.chat.moviebooking.repository.PasswordResetTokenRepository;
import com.chat.moviebooking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Random;

@Service
@RequiredArgsConstructor
@Slf4j
public class PasswordResetService {

    private final UserRepository userRepository;
    private final PasswordResetTokenRepository tokenRepository;
    private final PasswordEncoder             passwordEncoder;

    // ── Step 1: Generate OTP ─────────────────────────────
    @Transactional
    public void sendOtp(ForgotPasswordRequest request) {
        // Find user — but don't reveal if email exists (security)
        User user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

        if (user == null) {
            // Silently return — don't tell attacker if email exists
            log.info("Password reset requested for unknown email: {}", request.getEmail());
            return;
        }

        // Delete any old tokens for this user
        tokenRepository.deleteAllByUserEmail(request.getEmail());

        // Generate 6-digit OTP
        String otp = String.format("%06d", new Random().nextInt(999999));

        // Save token with 10-minute expiry
        PasswordResetToken token = PasswordResetToken.builder()
                .user(user)
                .otp(otp)
                .expiresAt(LocalDateTime.now().plusMinutes(10))
                .used(false)
                .build();

        tokenRepository.save(token);

        // In production → send via email (Nodemailer / JavaMail)
        // For student/dev → print to console
        log.info("========================================");
        log.info("  PASSWORD RESET OTP for {}  ", request.getEmail());
        log.info("  OTP: {}  (valid 10 minutes)", otp);
        log.info("========================================");

        System.out.println("\n==============================");
        System.out.println("  OTP for " + request.getEmail());
        System.out.println("  Your OTP: " + otp);
        System.out.println("  Valid for 10 minutes");
        System.out.println("==============================\n");
    }

    // ── Step 2: Verify OTP & reset password ──────────────
    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        // Find a valid unused token for this email
        PasswordResetToken token = tokenRepository
                .findValidToken(request.getEmail())
                .orElseThrow(() -> new RuntimeException(
                        "OTP is invalid or has expired. Please request a new one."));

        // Check OTP matches
        if (!token.getOtp().equals(request.getOtp())) {
            throw new RuntimeException("Incorrect OTP. Please try again.");
        }

        // Mark token as used
        token.setUsed(true);
        tokenRepository.save(token);

        // Update user's password
        User user = token.getUser();
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        log.info("Password reset successful for user: {}", request.getEmail());
    }
}
