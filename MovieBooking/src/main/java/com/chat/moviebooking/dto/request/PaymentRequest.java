package com.chat.moviebooking.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class PaymentRequest {

    @NotNull(message = "Booking ID is required")
    private Long bookingId;

    // UPI, CARD, NETBANKING, WALLET
    @NotBlank(message = "Payment method is required")
    private String paymentMethod;

    // Transaction ID from payment gateway
    @NotBlank(message = "Transaction ID is required")
    private String transactionId;
}
