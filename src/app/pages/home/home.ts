import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  banners: any[] = [];
  categories: any[] = [];
  newProducts: any[] = [];
  bestSelling: any[] = [];
  promotions: any[] = [];
  latestBlogs: any[] = [];
  loading = false;
  errorMessage = '';

  constructor(
    private apiService: ApiService,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadHome();
  }

  loadHome(): void {
    this.loading = true;
    this.errorMessage = '';

    this.apiService.getHome()
      .pipe(finalize(() => {
        this.loading = false;
        this.changeDetectorRef.markForCheck();
      }))
      .subscribe({
        next: (response: any) => {
          console.log('[Home] API response:', response);

          if (response?.success !== true || !response?.data) {
            this.errorMessage = response?.message || 'API không trả về đúng dữ liệu trang chủ.';
            return;
          }

          const data = response.data;
          this.banners = Array.isArray(data.banners) ? data.banners : [];
          this.categories = Array.isArray(data.categories) ? data.categories : [];
          this.newProducts = Array.isArray(data.newProducts) ? data.newProducts : [];
          this.bestSelling = Array.isArray(data.bestSelling) ? data.bestSelling : [];
          this.promotions = Array.isArray(data.promotions) ? data.promotions : [];
          this.latestBlogs = Array.isArray(data.latestBlogs) ? data.latestBlogs : [];

          console.log('[Home] Đã nạp dữ liệu:', {
            banners: this.banners.length,
            categories: this.categories.length,
            newProducts: this.newProducts.length,
            bestSelling: this.bestSelling.length,
            promotions: this.promotions.length,
            latestBlogs: this.latestBlogs.length
          });
        },
        error: (error) => {
          console.error('[Home] Gọi API thất bại:', error);
          this.errorMessage = error.status
            ? `Không tải được trang chủ (HTTP ${error.status}). Kiểm tra backend và MongoDB.`
            : 'Không kết nối được backend tại http://localhost:5000.';
        }
      });
  }

  getProductPrice(product: any): number {
    const salePrice = Number(product?.salePrice);
    const price = Number(product?.price);
    return salePrice > 0 && salePrice < price ? salePrice : price;
  }
}
