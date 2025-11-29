import { Component, OnInit } from '@angular/core';
import { PaginatedResponse } from '../models/paginated-response.model';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
  providers: [ProductService]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: string[] = [];
  selectedCategory: string = '';
  selectedFile: File | null = null;
  
  // Pagination properties
  currentPage: number = 0;
  pageSize: number = 10;
  totalElements: number = 0;
  totalPages: number = 0;
  
  loading: boolean = false;
  error: string = '';

  constructor(private productService: ProductService, private router: Router) { }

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

  deleteProduct(id: any) {
    this.productService.deleteProduct(id).subscribe(() => {
      this.loadProducts(); // Refresh the product list
    });
  }

  editProduct(id: any) {
    this.router.navigate(['./products/edit/', id]);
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

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  importProducts() {
    if (this.selectedFile) {
      this.productService.importProducts(this.selectedFile).subscribe(
        (data: Product[]) => {
          alert('Products imported successfully!');
          this.loadProducts(); // Refresh the product list
        },
        (error) => {
          console.error('Error importing products:', error);
          alert('Failed to import products. Please check the file format.');
        }
      );
    } else {
      alert('Please select a file to import.');
    }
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
