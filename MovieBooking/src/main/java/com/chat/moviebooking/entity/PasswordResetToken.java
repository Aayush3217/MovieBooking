package com.chat.moviebooking.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "password_reset_tokens")
@Setter @Getter @NoArgsConstructor @AllArgsConstructor @Builder
public class PasswordResetToken {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // The user this token belongs to
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // 6-digit OTP code
    @Column(nullable = false, length = 6)
    private String otp;

    // Token expires in 10 minutes
    @Column(name="expires_at", nullable = false)
    private LocalDateTime expiresAt;

    // Mark used so it can't be reused
    // ← FIX 2: use columnDefinition to avoid MySQL boolean mapping issue
    @Column(name = "is_used", nullable = false, columnDefinition = "TINYINT(1) DEFAULT 0")
    private boolean used = false;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;


    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (!used) used = false;
    }

}
