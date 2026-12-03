import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./features/products/products-list.component').then((m) => m.ProductsListComponent),
  },
  // 'new' має бути перед ':id', інакше "new" буде сприйнято як id
  {
    path: 'products/new',
    loadComponent: () =>
      import('./features/products/product-form.component').then((m) => m.ProductFormComponent),
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./features/products/product-details.component').then((m) => m.ProductDetailsComponent),
  },
  {
    path: 'products/:id/edit',
    loadComponent: () =>
      import('./features/products/product-form.component').then((m) => m.ProductFormComponent),
  },
  { path: '**', redirectTo: '' },
];
