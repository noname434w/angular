import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Product } from './product.model';

/** «Важкий» віджет — завантажується відкладено через @defer (on viewport). */
@Component({
  selector: 'app-product-stats',
  standalone: true,
  imports: [DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; text-align: left; }
    .stat b { display: block; font-size: 1.8rem; font-weight: 800; letter-spacing: -0.02em; }
    @media (max-width: 600px) { .stats { grid-template-columns: 1fr; } }
  `,
  template: `
    <div class="card stats">
      <div class="stat"><b>{{ products().length }}</b><span class="muted">товарів</span></div>
      <div class="stat"><b>{{ totalStock() }}</b><span class="muted">одиниць на складі</span></div>
      <div class="stat"><b>{{ avgPrice() | number: '1.0-0' }} ₴</b><span class="muted">середня ціна</span></div>
    </div>
  `,
})
export class ProductStatsComponent {
  products = input.required<Product[]>();

  totalStock = computed(() => this.products().reduce((sum, p) => sum + p.stock, 0));
  avgPrice = computed(() => {
    const list = this.products();
    return list.length ? list.reduce((sum, p) => sum + p.price, 0) / list.length : 0;
  });
}
