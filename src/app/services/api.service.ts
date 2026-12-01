import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BlogResponse, BlogDetailResponse } from '../types/blog';

@Injectable({ providedIn: 'root' })
export class ApiService {
  // Backend Express đang chạy ở cổng 5000
  private readonly apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  getHome(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/home`);
  }

  getProducts(search = ''): Observable<any> {
    let params = new HttpParams();
    if (search.trim()) params = params.set('search', search.trim());
    return this.http.get<any>(`${this.apiUrl}/products`, { params });
  }

  getProductBySlug(slug: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/products/slug/${encodeURIComponent(slug)}`);
  }
  
  getProductsByCategory(categoryId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/products`, {
      params: new HttpParams().set('category', categoryId)
    });
  }

  getCategories(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/categories`);
  }

  getCategoryBySlug(slug: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/categories/slug/${encodeURIComponent(slug)}`);
  }


  getBlogs() {
    return this.http.get<BlogResponse>(`${this.apiUrl}/blogs`);
  }

  getBlogBySlug(slug: string) {
    return this.http.get<BlogDetailResponse>(
      `${this.apiUrl}/blogs/slug/${encodeURIComponent(slug)}`
    );
  }
}
