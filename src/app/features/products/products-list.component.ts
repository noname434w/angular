import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product, stockStatus } from './product.model';
import { ProductsService } from './products.service';
import { ProductStatsComponent } from './product-stats.component';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [FormsModule, RouterLink, DecimalPipe, ProductStatsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.scss',
})
export class ProductsListComponent implements OnInit {
  private readonly service = inject(ProductsService);

  readonly pageSize = 5;

  // --- локальний стан (signals) ---
  products = signal<Product[]>([]);
  loading = signal(false);
  error = signal('');
  selectedCategory = signal('');
  page = signal(1);

  // --- похідний стан (computed) ---
  categories = computed(() => [...new Set(this.products().map((p) => p.category))].sort());

  filteredProducts = computed(() => {
    const category = this.selectedCategory();
    return category ? this.products().filter((p) => p.category === category) : this.products();
  });

  totalPages = computed(() => Math.max(1, Math.ceil(this.filteredProducts().length / this.pageSize)));

  currentPage = computed(() => Math.min(this.page(), this.totalPages()));

  pagedProducts = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredProducts().slice(start, start + this.pageSize);
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set('');
    this.service.list().subscribe({
      next: (data) => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Не вдалося завантажити товари. Чи запущено json-server (npm run api)?');
        this.loading.set(false);
      },
    });
  }

  onCategoryChange(category: string): void {
    this.selectedCategory.set(category);
    this.page.set(1);
  }

  goTo(page: number): void {
    this.page.set(Math.min(Math.max(1, page), this.totalPages()));
  }

  remove(p: Product): void {
    if (p.id == null || !confirm(`Видалити «${p.title}»?`)) return;
    this.service.delete(p.id).subscribe({
      next: () => this.products.update((list) => list.filter((x) => x.id !== p.id)),
      error: () => this.error.set('Не вдалося видалити товар.'),
    });
  }

  status(p: Product) {
    return stockStatus(p.stock);
  }

  trackById(_: number, item: Product): number | undefined {
    return item.id;
  }
}
