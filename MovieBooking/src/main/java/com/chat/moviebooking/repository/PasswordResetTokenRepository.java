package com.chat.moviebooking.repository;

import com.chat.moviebooking.entity.PasswordResetToken;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken, Long> {
    // Find latest valid (unused, not expired) OTP for a user
    @Query("""
        SELECT t FROM PasswordResetToken t
        WHERE t.user.email = :email
          AND t.used = false
          AND t.expiresAt > CURRENT_TIMESTAMP
        ORDER BY t.createdAt DESC
    """)
    Optional<PasswordResetToken> findValidToken(@Param("email") String email);

    // Delete all old tokens for a user before creating a new one
    @Modifying
    @Transactional
    @Query("DELETE FROM PasswordResetToken t WHERE t.user.email = :email")
    void deleteAllByUserEmail(@Param("email") String email);


}
