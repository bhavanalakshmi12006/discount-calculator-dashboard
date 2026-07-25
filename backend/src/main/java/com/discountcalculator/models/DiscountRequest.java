package com.discountcalculator.models;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/**
 * Incoming payload for POST /api/discount/calculate
 *
 * discountType is either "PERCENT" or "FLAT".
 */
public class DiscountRequest {

    @NotNull(message = "price is required")
    @DecimalMin(value = "0.0", inclusive = true, message = "price cannot be negative")
    private Double price;

    @NotBlank(message = "discountType is required (PERCENT or FLAT)")
    private String discountType;

    @NotNull(message = "discountValue is required")
    @DecimalMin(value = "0.0", inclusive = true, message = "discountValue cannot be negative")
    private Double discountValue;

    public DiscountRequest() {
    }

    public DiscountRequest(Double price, String discountType, Double discountValue) {
        this.price = price;
        this.discountType = discountType;
        this.discountValue = discountValue;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getDiscountType() {
        return discountType;
    }

    public void setDiscountType(String discountType) {
        this.discountType = discountType;
    }

    public Double getDiscountValue() {
        return discountValue;
    }

    public void setDiscountValue(Double discountValue) {
        this.discountValue = discountValue;
    }
}
