
import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';

interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  status?: boolean;
}

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './category.html',
  styleUrl: './category.css'
})
export class Categories implements OnInit {
  private apiService = inject(ApiService);
  private cdr = inject(ChangeDetectorRef);

  categories: Category[] = [];
  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.apiService.getCategories().subscribe({
      next: (response) => {
        this.categories = response.data ?? [];
        this.loading = false;
        this.cdr.detectChanges();

        console.log('Số danh mục:', this.categories.length);
      },
      error: (error) => {
        console.error('Lỗi tải danh mục:', error);
        this.errorMessage = 'Không thể tải danh mục!';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}
