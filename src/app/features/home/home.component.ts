import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  styles: `
    .hero { display: grid; grid-template-columns: 1.2fr 1fr; gap: 40px; align-items: center; padding: 24px 0 40px; }
    .lead { font-size: 1.15rem; color: var(--ink-soft); max-width: 46ch; margin-bottom: 24px; }
    .cta { display: flex; gap: 12px; flex-wrap: wrap; }
    .panel { padding: 0; overflow: hidden; }
    .panel .row { display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; border-bottom: 1px solid var(--line); }
    .panel .row:last-child { border-bottom: 0; }
    .panel .name { font-weight: 600; }
    .features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .features .card { box-shadow: none; }
    .features h3 { font-size: 1.05rem; margin-bottom: 6px; }
    .features p { margin: 0; color: var(--ink-soft); font-size: 0.95rem; }
    @media (max-width: 800px) { .hero, .features { grid-template-columns: 1fr; } }
  `,
  template: `
    <section class="hero">
      <div>
        <h1>Електроніка для роботи й навчання</h1>
        <p class="lead">
          Клавіатури, монітори, накопичувачі та аксесуари в одному каталозі.
          Фільтруйте за категорією, дивіться наявність і керуйте товарами.
        </p>
        <div class="cta">
          <a class="btn primary" routerLink="/products">Відкрити каталог</a>
          <a class="btn" routerLink="/products/new">Додати товар</a>
        </div>
      </div>
      <div class="card panel" aria-label="Приклад товарів">
        <div class="row"><span class="name">Механічна клавіатура</span><span class="badge ok">В наявності</span></div>
        <div class="row"><span class="name">Монітор 27"</span><span class="badge low">Лишилось 3</span></div>
        <div class="row"><span class="name">Портативний SSD</span><span class="badge ok">В наявності</span></div>
        <div class="row"><span class="name">Bluetooth-колонка</span><span class="badge out">Немає в наявності</span></div>
      </div>
    </section>

    <section class="features">
      <div class="card"><h3>Фільтр і пагінація</h3><p>Показуйте лише потрібну категорію й гортайте список по 5 товарів.</p></div>
      <div class="card"><h3>Повне керування</h3><p>Створюйте, редагуйте та видаляйте товари з валідацією форм.</p></div>
      <div class="card"><h3>Швидкий інтерфейс</h3><p>Сторінки завантажуються за потреби, а важкі блоки — коли з'являються на екрані.</p></div>
    </section>
  `,
})
export class HomeComponent {}
