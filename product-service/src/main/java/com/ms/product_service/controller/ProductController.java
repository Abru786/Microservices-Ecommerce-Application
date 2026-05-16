package com.ms.product_service.controller;

import com.ms.product_service.entity.Product;
import com.ms.product_service.service.ProductService;
import jakarta.servlet.http.HttpServletRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private static final Logger log = LoggerFactory.getLogger(ProductController.class);


    @Autowired
    private ProductService service;



    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id) {
        log.info("Fetching product with id: {}", id);

        return ResponseEntity.ok(service.getProductById(id));
    }
    // PUBLIC for authenticated users

    @GetMapping("/all")
    public ResponseEntity<?> getAll() {
        log.info("Fetching all products");
        return ResponseEntity.ok(service.getAllProducts());
    }

    // ADMIN ONLY (secured by Spring Security)
    @PostMapping("/add")
    public ResponseEntity<?> create(@RequestBody Product product) {
        log.info("Creating new product: {}", product.getName());

        return ResponseEntity.ok(service.createProduct(product));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id,
                                    @RequestBody Product product) {

        log.info("Updating product with id: {}", id);
        return ResponseEntity.ok(service.updateProduct(id, product));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.deleteProduct(id);
        log.info("Deleting product with id: {}", id);

        return ResponseEntity.ok(Map.of("message", "Product deleted"));
    }
}










//
//@RestController
//@RequestMapping("/api/products")
//public class ProductController {
//
//    @Autowired
//    private final ProductService service;
//
//    public ProductController(ProductService service) {
//        this.service = service;
//    }
//
//    // PUBLIC
//    @GetMapping("/all")
//    public ResponseEntity<?> getAll() {
//        return ResponseEntity.ok(service.getAllProducts());
//    }
//
//    // ADMIN ONLY
//    @PostMapping("/add")
//    public ResponseEntity<?> create(@RequestBody Product product,
//                                    HttpServletRequest request) {
//
//        if (!"ADMIN".equals(request.getAttribute("role"))) {
//            return ResponseEntity.status(HttpStatus.FORBIDDEN)
//                    .body(Map.of("message", "Only ADMIN can create products"));
//        }
//
//        return ResponseEntity.ok(service.createProduct(product));
//    }
//
//    // ADMIN ONLY
//    @PutMapping("/{id}")
//    public ResponseEntity<?> update(@PathVariable Long id,
//                                    @RequestBody Product product,
//                                    HttpServletRequest request) {
//
//        if (!"ADMIN".equals(request.getAttribute("role"))) {
//            return ResponseEntity.status(HttpStatus.FORBIDDEN)
//                    .body(Map.of("message", "Access denied"));
//        }
//
//        return ResponseEntity.ok(service.updateProduct(id, product));
//    }
//
//    // ADMIN ONLY
//    @DeleteMapping("/{id}")
//    public ResponseEntity<?> delete(@PathVariable Long id,
//                                    HttpServletRequest request) {
//
//        if (!"ADMIN".equals(request.getAttribute("role"))) {
//            return ResponseEntity.status(HttpStatus.FORBIDDEN)
//                    .body(Map.of("message", "Access denied"));
//        }
//
//        service.deleteProduct(id);
//
//        return ResponseEntity.ok(Map.of("message", "Product deleted"));
//    }
//}