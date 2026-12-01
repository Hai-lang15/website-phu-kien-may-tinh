
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  keyword = '';

  constructor(private router: Router) {}

  searchProduct() {
    const value = this.keyword.trim();

    if (value) {
      this.router.navigate(['/products'], {
        queryParams: { search: value }
      });
    }
  }
}
