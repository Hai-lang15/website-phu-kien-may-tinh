
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Blog } from '../../types/blog';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterLink],
  templateUrl: './blog-detail.html',
  styleUrl: './blog-detail.css'
})
export class BlogDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private apiService = inject(ApiService);
  private cdr = inject(ChangeDetectorRef);

  blog: Blog | null = null;
  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const slug = params.get('slug');

        this.blog = null;
        this.errorMessage = '';
        this.loading = true;

        if (!slug) {
          throw new Error('Không tìm thấy slug bài viết!');
        }

        return this.apiService.getBlogBySlug(slug);
      })
    ).subscribe({
      next: (response) => {
        this.blog = response.data;
        this.loading = false;
        this.cdr.markForCheck();

        console.log('Chi tiết bài viết:', this.blog);
      },
      error: (error) => {
        console.error('Lỗi lấy chi tiết bài viết:', error);

        this.blog = null;
        this.errorMessage = 'Bài viết không tồn tại hoặc đã bị ẩn.';
        this.loading = false;

        this.cdr.markForCheck();
      }
    });
  }
}
