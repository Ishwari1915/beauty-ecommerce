package com.example.demo;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.*;
import java.util.List;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "*")
public class CustomerController {

    private final CustomerRepository repository;

    public CustomerController(CustomerRepository repository) {
        this.repository = repository;
    }

    // REGISTER CUSTOMER
    @PostMapping
    public Customer addCustomer(@RequestBody Customer customer) {

        if (repository.existsByEmail(customer.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        return repository.save(customer);
    }

    // CUSTOMER LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Customer customer) {

        Customer existing = repository
            .findByEmail(customer.getEmail())
            .orElse(null);

        if (existing == null ||
            !existing.getPassword().equals(customer.getPassword())) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body("Invalid Email or Password");
        }

        return ResponseEntity.ok(existing);
    }

    // GET ALL CUSTOMERS FOR ADMIN
    @GetMapping
    public List<Customer> getCustomers() {
        return repository.findAll();
    }
}