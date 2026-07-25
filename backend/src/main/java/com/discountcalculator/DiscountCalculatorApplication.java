package com.discountcalculator;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Application entry point.
 * This is the Java/Spring Boot equivalent of server.js — it boots the
 * embedded server and wires up everything under controllers/, services/,
 * models/, config/ and middleware/.
 *
 * Run with:  mvn spring-boot:run
 * Or build:  mvn clean package  ->  java -jar target/discount-calculator-backend.jar
 */
@SpringBootApplication
public class DiscountCalculatorApplication {

    public static void main(String[] args) {
        SpringApplication.run(DiscountCalculatorApplication.class, args);
    }
}
