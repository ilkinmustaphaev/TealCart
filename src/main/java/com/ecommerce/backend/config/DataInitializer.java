package com.ecommerce.backend.config;

import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final ProductRepository productRepository;

    @Override
    public void run(String... args) {
        if (productRepository.count() > 0) {
            return;
        }

        List<Product> sampleProducts = List.of(
                new Product("Wireless Mouse", "Ergonomic wireless mouse with USB receiver", new BigDecimal("24.99"), 120),
                new Product("Mechanical Keyboard", "RGB mechanical keyboard with brown switches", new BigDecimal("79.99"), 75),
                new Product("27-Inch Monitor", "Full HD monitor with IPS panel", new BigDecimal("189.99"), 40),
                new Product("USB-C Hub", "7-in-1 USB-C hub with HDMI and Ethernet", new BigDecimal("49.99"), 95),
                new Product("Noise-Cancelling Headphones", "Over-ear Bluetooth headphones with ANC", new BigDecimal("129.99"), 60)
        );

        productRepository.saveAll(sampleProducts);
    }
}
