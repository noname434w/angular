import { Component, OnInit, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product, stockStatus } from './product.model';
import { ProductsService } from './products.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  styles: `
    .detail { max-width: 560px; }
    .detail .top { display: flex; gap: 8px; margin-bottom: 12px; }
    .price { font-size: 2.2rem; font-weight: 800; letter-spacing: -0.02em; margin: 8px 0 20px; }
    dl { display: grid; grid-template-columns: 140px 1fr; gap: 8px 16px; margin: 0 0 24px; }
    dt { color: var(--ink-soft); }
    dd { margin: 0; font-weight: 600; }
  `,
  template: `
    <a class="back-link" routerLink="/products">← До каталогу</a>

    @if (loading()) {
      <p class="muted">Loading...</p>
    }
    @if (error()) {
      <p class="alert" role="alert">{{ error() }}</p>
    }
    @if (product(); as p) {
      <article class="card detail">
        <div class="top">
          <span class="badge tag">{{ p.category }}</span>
          <span class="badge" [class]="'badge ' + status(p).tone">{{ status(p).label }}</span>
        </div>
        <h2>{{ p.title }}</h2>
        <div class="price">{{ p.price | number }} ₴</div>
        <dl>
          <dt>Категорія</dt><dd>{{ p.category }}</dd>
          <dt>На складі</dt><dd>{{ p.stock }} шт.</dd>
          <dt>Артикул</dt><dd>№{{ p.id }}</dd>
        </dl>
        <a class="btn primary" [routerLink]="['/products', p.id, 'edit']">Редагувати</a>
      </article>
    }
  `,})
export class ProductDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(ProductsService);

  product = signal<Product | null>(null);
  loading = signal(false);
  error = signal('');

  status(p: Product) {
    return stockStatus(p.stock);
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loading.set(true);
    this.service.get(id).subscribe({
      next: (data) => {
        this.product.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load');
        this.loading.set(false);
      },
    });
  }
}
