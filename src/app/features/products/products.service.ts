import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from './product.model';

export const API_URL = 'http://localhost:3000/products';

/** CRUD-сервіс для роботи з товарами (json-server). */
@Injectable({ providedIn: 'root' })
export class ProductsService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = API_URL;

  list(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  get(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  create(p: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, p);
  }

  update(id: number, p: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, p);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
