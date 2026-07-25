package com.discountcalculator.controllers;

import com.discountcalculator.models.DiscountRequest;
import com.discountcalculator.models.DiscountResponse;
import com.discountcalculator.routes.ApiRoutes;
import com.discountcalculator.services.DiscountService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

/**
 * HTTP entry points for discount calculations.
 * Route paths are centralized in routes/ApiRoutes.java rather than
 * hard-coded here, so the API surface can be seen at a glance.
 */
@RestController
@RequestMapping(ApiRoutes.DISCOUNT_BASE)
public class DiscountController {

    private final DiscountService discountService;

    public DiscountController(DiscountService discountService) {
        this.discountService = discountService;
    }

    @PostMapping(ApiRoutes.CALCULATE)
    public DiscountResponse calculate(@Valid @RequestBody DiscountRequest request) {
        return discountService.calculate(request);
    }

    @GetMapping(ApiRoutes.HEALTH)
    public String health() {
        return "OK";
    }
}
