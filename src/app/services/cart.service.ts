import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Product {
  _id: string;
  name: string;
  slug: string;
  category?: {
    _id: string;
    name: string;
    slug: string;
  };
  image: string;
  price: number;
  salePrice?: number | null;
  description?: string;
  stock: number;
  soldCount?: number;
  isFeatured?: boolean;
  status?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly storageKey = 'techzone_cart';

  private cartSubject = new BehaviorSubject<CartItem[]>(
    this.loadCart()
  );

  cart$ = this.cartSubject.asObservable();

  // Đọc giỏ hàng từ LocalStorage
  private loadCart(): CartItem[] {
    try {
      const data = localStorage.getItem(this.storageKey);

      if (!data) return [];

      const items: CartItem[] = JSON.parse(data);

      if (!Array.isArray(items)) return [];

      return items.filter(item =>
        item?.product?._id &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      );
    } catch {
      return [];
    }
  }

  // Lưu giỏ hàng
  private saveCart(items: CartItem[]): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(items)
    );

    this.cartSubject.next(items);
  }

  // Lấy giá bán thực tế
  getPrice(product: Product): number {
    return product.salePrice !== null &&
      product.salePrice !== undefined &&
      product.salePrice > 0
      ? product.salePrice
      : product.price;
  }

  // Thêm sản phẩm
  addToCart(product: Product): void {
    if (!product || product.stock <= 0) return;

    const items = [...this.cartSubject.value];

    const index = items.findIndex(
      item => item.product._id === product._id
    );

    if (index !== -1) {
      if (items[index].quantity >= product.stock) return;

      items[index] = {
        ...items[index],
        quantity: items[index].quantity + 1,
        product: { ...product }
      };
    } else {
      items.push({
        product: { ...product },
        quantity: 1
      });
    }

    this.saveCart(items);
  }

  // Thay đổi số lượng
  updateQuantity(id: string, quantity: number): void {
    const items = [...this.cartSubject.value];

    const index = items.findIndex(
      item => item.product._id === id
    );

    if (index === -1) return;

    if (quantity <= 0) {
      this.removeItem(id);
      return;
    }

    const stock = items[index].product.stock;

    items[index] = {
      ...items[index],
      quantity: Math.min(quantity, stock)
    };

    this.saveCart(items);
  }

  // Xóa một sản phẩm
  removeItem(id: string): void {
    const items = this.cartSubject.value.filter(
      item => item.product._id !== id
    );

    this.saveCart(items);
  }

  // Xóa toàn bộ giỏ hàng
  clearCart(): void {
    this.saveCart([]);
  }

  // Tổng số lượng
  getTotalQuantity(): number {
    return this.cartSubject.value.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }

  // Tổng tiền
  getTotalPrice(): number {
    return this.cartSubject.value.reduce(
      (total, item) =>
        total + this.getPrice(item.product) * item.quantity,
      0
    );
  }
}