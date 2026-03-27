package com.chat.moviebooking.controller;

import com.chat.moviebooking.dto.request.PaymentRequest;
import com.chat.moviebooking.dto.response.ApiResponse;
import com.chat.moviebooking.dto.response.PaymentResponse;
import com.chat.moviebooking.services.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    // POST /api/payments
    // Pay for a booking (login required)
    // Body: { "bookingId": 1, "paymentMethod": "UPI", "transactionId": "TXN123" }
    @PostMapping
    public ResponseEntity<ApiResponse<PaymentResponse>> makePayment(
            @Valid @RequestBody PaymentRequest request,
            @AuthenticationPrincipal String userEmail){
        PaymentResponse data = paymentService.makePayment(request, userEmail);
        return ResponseEntity.ok(ApiResponse.success("Payment successfully", data));
    }

    // GET /api/payments/my
    // Get all my payments (login required)
    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<PaymentResponse>>> getMyPayments(@AuthenticationPrincipal String userEmail){
        return ResponseEntity.ok(ApiResponse.success("My Payments", paymentService.getMyPayments(userEmail)));
    }

    // PUT /api/payments/{bookingId}/refund
    // Refund payment for a booking (login required)
    @PutMapping("/{bookingId}/refund")
    public ResponseEntity<ApiResponse<PaymentResponse>> refundPayment(
            @PathVariable Long bookingId,
            @AuthenticationPrincipal String userEmail) {

        PaymentResponse data = paymentService.refundPayment(bookingId, userEmail);
        return ResponseEntity.ok(ApiResponse.success("Payment refunded successfully", data));
    }
}
