package com.discountcalculator.models;

/**
 * Outgoing payload for POST /api/discount/calculate
 */
public class DiscountResponse {

    private Double originalPrice;
    private String discountType;
    private Double discountValue;
    private Double amountSaved;
    private Double finalPrice;

    public DiscountResponse() {
    }

    public DiscountResponse(Double originalPrice, String discountType, Double discountValue,
                             Double amountSaved, Double finalPrice) {
        this.originalPrice = originalPrice;
        this.discountType = discountType;
        this.discountValue = discountValue;
        this.amountSaved = amountSaved;
        this.finalPrice = finalPrice;
    }

    public Double getOriginalPrice() {
        return originalPrice;
    }

    public void setOriginalPrice(Double originalPrice) {
        this.originalPrice = originalPrice;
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

    public Double getAmountSaved() {
        return amountSaved;
    }

    public void setAmountSaved(Double amountSaved) {
        this.amountSaved = amountSaved;
    }

    public Double getFinalPrice() {
        return finalPrice;
    }

    public void setFinalPrice(Double finalPrice) {
        this.finalPrice = finalPrice;
    }
}
