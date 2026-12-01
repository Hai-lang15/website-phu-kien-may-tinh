
import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Categories } from './pages/category/category';
import { Blogs } from './pages/blogs/blogs';
import { BlogDetail } from './pages/blog-detail/blog-detail';
// import { BottomNav } from './components/bottom-nav/bottom-nav';
import { Cart } from './pages/cart/cart';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: Products },
  { path: 'product/:slug', component: ProductDetail },
  { path: 'category', component: Categories },
  { path: 'category/:slug', component: Categories },
  { path: 'bai_viet', component: Blogs },
  { path: 'bai_viet/:slug', component: BlogDetail },
  // { path: 'bottomnav', component: BottomNav },

  { path: 'cart', component: Cart },
  { path: '**', redirectTo: '' }
];
