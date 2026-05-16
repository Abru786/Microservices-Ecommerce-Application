package com.ms.product_service.service;

import com.ms.product_service.entity.Product;

import java.util.List;

public interface ProductService {



    Product createProduct(Product product);

    List<Product> getAllProducts();



    Product updateProduct(Long id, Product product);

    void deleteProduct(Long id);
    Product getProductById(Long id);
}

