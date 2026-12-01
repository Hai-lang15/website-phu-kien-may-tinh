
import { Component, OnInit, DestroyRef, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { CartService, Product } from '../../services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail implements OnInit {
  private cdr = inject(ChangeDetectorRef);

  product: Product | null = null;
  loading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    public cartService: CartService,
    private destroyRef: DestroyRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const slug = params.get('slug');

        this.loading = true;
        this.errorMessage = '';
        this.product = null;
        this.cdr.markForCheck();

        if (!slug) {
          throw new Error('Không tìm thấy slug sản phẩm.');
        }

        return this.apiService.getProductBySlug(slug);
      }),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: response => {
        if (response.success && response.data) {
          this.product = response.data;
        } else {
          this.errorMessage = 'Không tìm thấy sản phẩm.';
        }

        this.loading = false;
        this.cdr.markForCheck();

        console.log('Chi tiết sản phẩm:', this.product);
      },
      error: error => {
        console.error('Lỗi tải chi tiết sản phẩm:', error);

        this.product = null;
        this.errorMessage = 'Không tìm thấy sản phẩm hoặc không thể kết nối máy chủ.';
        this.loading = false;

        this.cdr.markForCheck();
      }
    });
  }

  getPrice(product: Product): number {
    if (
      product.salePrice !== null &&
      product.salePrice !== undefined &&
      product.salePrice > 0 &&
      product.salePrice < product.price
    ) {
      return product.salePrice;
    }

    return product.price;
  }

  addToCart(): void {
    if (!this.product || this.product.stock <= 0) {
      return;
    }

    this.cartService.addToCart(this.product);
    alert('Đã thêm sản phẩm vào giỏ hàng!');
  }
}
