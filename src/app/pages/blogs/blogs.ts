
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Blog } from '../../types/blog';

@Component({
  selector: 'app-blogs',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DatePipe],
  templateUrl: './blogs.html',
  styleUrl: './blogs.css'
})
export class Blogs implements OnInit {
  private apiService = inject(ApiService);
  private cdr = inject(ChangeDetectorRef);

  blogs: Blog[] = [];
  keyword = '';
  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.loadBlogs();
  }

  // Lấy danh sách bài viết từ API
  loadBlogs(): void {
    this.loading = true;
    this.errorMessage = '';
    this.cdr.markForCheck();

    this.apiService.getBlogs().subscribe({
      next: (response) => {
        this.blogs = response.data ?? [];
        this.loading = false;

        // Thông báo Angular cập nhật giao diện
        this.cdr.markForCheck();

        console.log('Danh sách bài viết:', this.blogs);
      },
      error: (error) => {
        console.error('Lỗi lấy bài viết:', error);

        this.errorMessage = 'Không thể tải bài viết. Vui lòng thử lại!';
        this.loading = false;

        this.cdr.markForCheck();
      }
    });
  }

  // Lọc bài viết theo tiêu đề
  get filteredBlogs(): Blog[] {
    const value = this.keyword.trim().toLowerCase();

    if (!value) {
      return this.blogs;
    }

    return this.blogs.filter(blog =>
      (blog.title ?? '').toLowerCase().includes(value)
    );
  }
}
