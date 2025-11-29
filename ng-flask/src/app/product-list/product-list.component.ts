import { Component, OnInit } from '@angular/core';
import { PaginatedResponse } from '../models/paginated-response.model';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: string[] = [];
  selectedCategory: string = '';
  
  // Pagination properties
  currentPage: number = 0;
  pageSize: number = 10;
  totalElements: number = 0;
  totalPages: number = 0;
  
  loading: boolean = false;
  error: string = '';

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = '';

    if (this.selectedCategory) {
      this.loadProductsByCategory();
    } else {
      this.loadAllProducts();
    }
  }

  loadAllProducts(): void {
    this.productService.getAllProducts(this.currentPage, this.pageSize)
      .subscribe({
        next: (response: PaginatedResponse<Product>) => {
          this.products = response.content;
          this.totalElements = response.totalElements;
          this.totalPages = response.totalPages;
          this.loading = false;
        },
        error: (error: any) => {
          this.error = 'Failed to load products';
          this.loading = false;
          console.error('Error loading products:', error);
        }
      });
  }

  loadProductsByCategory(): void {
    this.productService.getProductsByCategory(this.selectedCategory, this.currentPage, this.pageSize)
      .subscribe({
        next: (response: PaginatedResponse<Product>) => {
          this.products = response.content;
          this.totalElements = response.totalElements;
          this.totalPages = response.totalPages;
          this.loading = false;
        },
        error: (error: any) => {
          this.error = `Failed to load products for category: ${this.selectedCategory}`;
          this.loading = false;
          console.error('Error loading products by category:', error);
        }
      });
  }

  loadCategories(): void {
    this.productService.getAllCategories()
      .subscribe({
        next: (categories: string[]) => {
          this.categories = categories;
        },
        error: (error: any) => {
          console.error('Error loading categories:', error);
        }
      });
  }

  onCategoryChange(category: string): void {
    this.selectedCategory = category;
    this.currentPage = 0; // Reset to first page when category changes
    this.loadProducts();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadProducts();
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.currentPage = 0; // Reset to first page when page size changes
    this.loadProducts();
  }

  // Utility method to generate page numbers for pagination
  getPageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }

  // Calculate star rating for display
  getStarRating(rate: number): string {
    return '⭐'.repeat(Math.round(rate));
  }
}
