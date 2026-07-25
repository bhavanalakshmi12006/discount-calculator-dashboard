package com.discountcalculator.services;

import com.discountcalculator.models.DiscountRequest;
import com.discountcalculator.models.DiscountResponse;
import com.discountcalculator.utils.DiscountUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Business logic for turning a DiscountRequest into a DiscountResponse.
 * Kept separate from the controller so it can be reused or unit-tested
 * without needing an HTTP context.
 */
@Service
public class DiscountService {

    @Value("${app.discount.max-percent}")
    private double maxPercent;

    @Value("${app.discount.max-flat}")
    private double maxFlat;

    public DiscountResponse calculate(DiscountRequest request) {
        String type = request.getDiscountType().trim().toUpperCase();
        double price = request.getPrice();
        double value = request.getDiscountValue();

        double amountSaved;

        switch (type) {
            case "PERCENT" -> {
                if (value > maxPercent) {
                    throw new IllegalArgumentException(
                            "discountValue cannot exceed " + maxPercent + "% for PERCENT discounts");
                }
                amountSaved = DiscountUtils.calculatePercentSavings(price, value);
            }
            case "FLAT" -> {
                if (value > maxFlat) {
                    throw new IllegalArgumentException(
                            "discountValue cannot exceed " + maxFlat + " for FLAT discounts");
                }
                amountSaved = DiscountUtils.calculateFlatSavings(price, value);
            }
            default -> throw new IllegalArgumentException(
                    "discountType must be either PERCENT or FLAT, got: " + request.getDiscountType());
        }

        double finalPrice = DiscountUtils.roundToCents(price - amountSaved);

        return new DiscountResponse(price, type, value, amountSaved, finalPrice);
    }
}
