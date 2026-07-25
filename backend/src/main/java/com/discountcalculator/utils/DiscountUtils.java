package com.discountcalculator.utils;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * Pure, stateless helpers for discount math.
 * Kept separate from DiscountService so the arithmetic can be unit-tested
 * in isolation and reused elsewhere (e.g. bulk calculations later).
 */
public final class DiscountUtils {

    private DiscountUtils() {
        // no instances
    }

    public static double roundToCents(double value) {
        return BigDecimal.valueOf(value)
                .setScale(2, RoundingMode.HALF_UP)
                .doubleValue();
    }

    public static double calculatePercentSavings(double price, double percent) {
        return roundToCents(price * (percent / 100.0));
    }

    public static double calculateFlatSavings(double price, double flatAmount) {
        // never let a flat discount save more than the item costs
        return roundToCents(Math.min(price, flatAmount));
    }
}
