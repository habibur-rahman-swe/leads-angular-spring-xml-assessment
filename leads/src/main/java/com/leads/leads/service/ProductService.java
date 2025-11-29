package com.leads.leads.service;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.leads.leads.dto.Product;

@Service
public class ProductService {

    @Value("${fakestoreapi.url:https://fakestoreapi.com}")
    private String apiBaseUrl;

    private final RestTemplate restTemplate;

    @Autowired
    public ProductService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    // GET all products with pagination
    public Page<Product> getAllProducts(Pageable pageable) {
        try {
            String url = apiBaseUrl + "/products";
            Product[] productsArray = restTemplate.getForObject(url, Product[].class);
            
            if (productsArray == null) {
                return new PageImpl<>(Collections.emptyList(), pageable, 0);
            }

            List<Product> allProducts = Arrays.asList(productsArray);
            return paginateList(allProducts, pageable);
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch products from FakeStoreAPI", e);
        }
    }

    // GET product by ID
    public Product getProductById(int id) {
        try {
            String url = apiBaseUrl + "/products/" + id;
            return restTemplate.getForObject(url, Product.class);
        } catch (Exception e) {
            throw new RuntimeException("Product not found with id: " + id, e);
        }
    }

    // GET products by category with pagination
    public Page<Product> getProductsByCategory(String category, Pageable pageable) {
        try {
            String url = apiBaseUrl + "/products/category/" + category;
            Product[] productsArray = restTemplate.getForObject(url, Product[].class);
            
            if (productsArray == null) {
                return new PageImpl<>(Collections.emptyList(), pageable, 0);
            }

            List<Product> products = Arrays.asList(productsArray);
            return paginateList(products, pageable);
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch products for category: " + category, e);
        }
    }

    // GET all categories
    public List<String> getAllCategories() {
        try {
            String url = apiBaseUrl + "/products/categories";
            ResponseEntity<List<String>> response = restTemplate.exchange(
                url, 
                HttpMethod.GET, 
                null, 
                new ParameterizedTypeReference<List<String>>() {}
            );
            return response.getBody();
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch categories from FakeStoreAPI", e);
        }
    }

    // POST - Create new product
    public Product createProduct(Product product) {
        try {
            String url = apiBaseUrl + "/products";
            return restTemplate.postForObject(url, product, Product.class);
        } catch (Exception e) {
            throw new RuntimeException("Failed to create product", e);
        }
    }

    // PUT - Update product
    public Product updateProduct(int id, Product product) {
        try {
            String url = apiBaseUrl + "/products/" + id;
            restTemplate.put(url, product);
            return getProductById(id); // Return updated product
        } catch (Exception e) {
            throw new RuntimeException("Failed to update product with id: " + id, e);
        }
    }

    // DELETE product
    public void deleteProduct(int id) {
        try {
            String url = apiBaseUrl + "/products/" + id;
            restTemplate.delete(url);
        } catch (Exception e) {
            throw new RuntimeException("Failed to delete product with id: " + id, e);
        }
    }

    // Helper method for pagination
    private Page<Product> paginateList(List<Product> products, Pageable pageable) {
        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), products.size());
        
        if (start > products.size()) {
            return new PageImpl<>(Collections.emptyList(), pageable, products.size());
        }
        
        return new PageImpl<>(products.subList(start, end), pageable, products.size());
    }
}