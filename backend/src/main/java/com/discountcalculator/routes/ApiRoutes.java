package com.discountcalculator.routes;

/**
 * Spring Boot maps routes with annotations directly on the controller
 * methods (there's no separate router file like Express's routes/ folder).
 * This class exists so every URL path still lives in ONE place — the
 * routes/ folder — instead of being scattered across controllers.
 *
 * Full endpoints exposed by this service:
 *   POST /api/discount/calculate
 *   GET  /api/discount/health
 */
public final class ApiRoutes {

    private ApiRoutes() {
        // no instances
    }

    public static final String DISCOUNT_BASE = "/api/discount";
    public static final String CALCULATE = "/calculate";
    public static final String HEALTH = "/health";
}
