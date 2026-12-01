
import { Component, OnInit, ChangeDetectorRef, DestroyRef } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { finalize, distinctUntilChanged, map } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { ProductService } from '../../services/product.service';
import { CartService, Product } from '../../services/cart.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, CurrencyPipe],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  products: Product[] = [];
  searchText = '';
  loading = false;
  errorMessage = '';

  constructor(
    private productService: ProductService,
    public cartService: CartService,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute,
    private destroyRef: DestroyRef
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.pipe(
      map(params => params.get('search') || ''),
      distinctUntilChanged(),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(keyword => {
      this.searchText = keyword;
      this.loadProducts();
    });
  }

  loadProducts(): void {
    this.loading = true;
    this.errorMessage = '';
    this.cdr.markForCheck();

    this.productService.getProducts(this.searchText)
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (response) => {
          this.products = response.data || [];
          console.log('Đã tải sản phẩm:', this.products.length);
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error('Lỗi tải sản phẩm:', error);
          this.errorMessage = 'Không thể tải sản phẩm.';
          this.cdr.markForCheck();
        }
      });
  }

  searchProducts(): void {
    this.loadProducts();
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    alert('Đã thêm sản phẩm vào giỏ hàng!');
  }
}
