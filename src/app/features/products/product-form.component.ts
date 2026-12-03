import { Component, OnInit, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from './product.model';
import { ProductsService } from './products.service';

/** Власний валідатор: назва не може складатися лише з цифр. */
export const notOnlyDigits: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = String(control.value ?? '').trim();
  return value && /^\d+$/.test(value) ? { onlyDigits: true } : null;
};

/** Форма для створення (/products/new) та редагування (/products/:id/edit). */
@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  styles: `
    .form-card { max-width: 520px; }
    form { display: grid; gap: 18px; }
    label { display: grid; gap: 6px; font-weight: 600; font-size: 0.95rem; }
    input {
      padding: 11px 14px; border: 1px solid #cfd4dc; border-radius: 10px; font: inherit; font-weight: 400;
      background: #fff; color: var(--ink);
      &:focus { outline: 3px solid var(--brand-tint); border-color: var(--brand); }
      &.invalid { border-color: var(--danger); background: var(--danger-tint); }
    }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .row { display: flex; gap: 8px; margin-top: 4px; }
  `,
  template: `
    <a class="back-link" routerLink="/products">← До каталогу</a>
    <h2>{{ editId() ? 'Редагування товару' : 'Новий товар' }}</h2>

    <form class="card form-card" [formGroup]="form" (ngSubmit)="onSubmit()">
      <label>
        Назва
        <input formControlName="title" placeholder="Name" [class.invalid]="showError('title')" />
        @if (showError('title')) {
          <span class="error">
            @if (form.controls.title.hasError('required')) { Назва обов'язкова }
            @else if (form.controls.title.hasError('minlength')) { Мінімум 2 символи }
            @else if (form.controls.title.hasError('onlyDigits')) { Назва не може складатися лише з цифр }
          </span>
        }
      </label>

      <label>
        Категорія
        <input formControlName="category" placeholder="Category" [class.invalid]="showError('category')" />
        @if (showError('category')) {
          <span class="error">Категорія обов'язкова</span>
        }
      </label>

      <div class="pair">
      <label>
        Ціна (₴)
        <input formControlName="price" type="number" placeholder="Price" [class.invalid]="showError('price')" />
        @if (showError('price')) {
          <span class="error">Ціна має бути не менше 1</span>
        }
      </label>

      <label>
        Кількість на складі
        <input formControlName="stock" type="number" placeholder="Stock" [class.invalid]="showError('stock')" />
        @if (showError('stock')) {
          <span class="error">Кількість не може бути від'ємною</span>
        }
      </label>
      </div>

      @if (error()) {
        <p class="alert" role="alert">{{ error() }}</p>
      }

      <div class="row">
        <button class="btn primary" type="submit" [disabled]="form.invalid || saving()">
          {{ saving() ? 'Збереження…' : 'Save' }}
        </button>
        <a class="btn" routerLink="/products">Скасувати</a>
      </div>
    </form>
  `,
})
export class ProductFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(ProductsService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  editId = signal<number | null>(null);
  saving = signal(false);
  error = signal('');

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(2), notOnlyDigits]],
    price: [0, [Validators.required, Validators.min(1)]],
    category: ['', Validators.required],
    stock: [0, [Validators.required, Validators.min(0)]],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      this.editId.set(id);
      this.service.get(id).subscribe({
        next: (p) => this.form.patchValue(p),
        error: () => this.error.set('Не вдалося завантажити товар для редагування.'),
      });
    }
  }

  showError(name: 'title' | 'price' | 'category' | 'stock'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.dirty || c.touched);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value: Product = this.form.getRawValue();
    const id = this.editId();
    this.saving.set(true);
    this.error.set('');

    const request$ = id ? this.service.update(id, value) : this.service.create(value);
    request$.subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => {
        this.error.set('Не вдалося зберегти товар.');
        this.saving.set(false);
      },
    });
  }
}
