import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <div class="inner">
        <a class="logo" routerLink="/" aria-label="Каталог товарів — на головну">
          <i class="logo-mark"></i><span>Каталог</span>
        </a>
        <nav aria-label="Основне меню">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
          <a routerLink="/products" routerLinkActive="active">Products</a>
        </nav>
      </div>
    </header>
    <main class="container">
      <router-outlet />
    </main>
    <footer class="site-footer">Лабораторна робота №3 · Angular</footer>
  `,
})
export class AppComponent {}
