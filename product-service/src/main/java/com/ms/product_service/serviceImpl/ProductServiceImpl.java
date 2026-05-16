package com.ms.product_service.serviceImpl;

import com.ms.product_service.entity.Product;
import com.ms.product_service.exception.ResourceNotFoundException;
import com.ms.product_service.repository.ProductRepository;
import com.ms.product_service.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepository repo;

    @Override
    public Product createProduct(Product product) {
        return repo.save(product);
    }

    @Override
    public Product updateProduct(Long id, Product product) {

        Product existing = repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        existing.setName(product.getName());
        existing.setPrice(product.getPrice());
        existing.setDescription(product.getDescription());

        return repo.save(existing);
    }

    @Override
    public void deleteProduct(Long id) {

        Product product = repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        repo.delete(product);
    }

    @Override
    public Product getProductById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }
    @Override
    public List<Product> getAllProducts() {
        return repo.findAll();
    }


}
