package com.example.ecommerce.config;

import com.example.ecommerce.entity.Customer;
import com.example.ecommerce.entity.Order;
import com.example.ecommerce.entity.Product;
import com.example.ecommerce.repository.CustomerRepository;
import com.example.ecommerce.repository.OrderRepository;
import com.example.ecommerce.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final CustomerRepository customerRepository;
    private final OrderRepository orderRepository;

    public DataInitializer(ProductRepository productRepository,
                           CustomerRepository customerRepository,
                           OrderRepository orderRepository) {
        this.productRepository = productRepository;
        this.customerRepository = customerRepository;
        this.orderRepository = orderRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Seed Products
        Product p1 = Product.builder()
                .name("Laptop")
                .description("Gaming Laptop with High Performance GPU")
                .price(75000.0)
                .quantity(10)
                .category("Electronics")
                .build();

        Product p2 = Product.builder()
                .name("Smartphone")
                .description("Flagship 5G Smartphone with OLED display")
                .price(45000.0)
                .quantity(25)
                .category("Electronics")
                .build();

        Product p3 = Product.builder()
                .name("Wireless Headphones")
                .description("Over-ear Active Noise Cancelling Headphones")
                .price(5000.0)
                .quantity(50)
                .category("Audio")
                .build();

        Product p4 = Product.builder()
                .name("Smartwatch")
                .description("Fitness tracking Smartwatch with Heart Rate Monitor")
                .price(8000.0)
                .quantity(30)
                .category("Wearables")
                .build();

        Product p5 = Product.builder()
                .name("Mechanical Keyboard")
                .description("RGB Mechanical Gaming Keyboard with Blue Switches")
                .price(3500.0)
                .quantity(40)
                .category("Electronics")
                .build();

        productRepository.saveAll(List.of(p1, p2, p3, p4, p5));

        // Seed Customers
        Customer c1 = Customer.builder()
                .name("John Doe")
                .email("john.doe@example.com")
                .phone("9876543210")
                .address("123 Main St, Tech City")
                .build();

        Customer c2 = Customer.builder()
                .name("Jane Smith")
                .email("jane.smith@example.com")
                .phone("9876543211")
                .address("456 Park Ave, Innovation Hub")
                .build();

        Customer c3 = Customer.builder()
                .name("Bob Johnson")
                .email("bob.johnson@example.com")
                .phone("9876543212")
                .address("789 Broadway, Metroville")
                .build();

        customerRepository.saveAll(List.of(c1, c2, c3));

        // Seed Sample Order
        Order sampleOrder = Order.builder()
                .customer(c1)
                .products(List.of(p1, p3))
                .totalAmount(80000.0)
                .status("COMPLETED")
                .orderDate(LocalDateTime.now())
                .build();

        orderRepository.save(sampleOrder);

        System.out.println(">>> Sample E-Commerce Data initialized successfully! <<<");
    }
}
