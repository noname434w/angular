export interface Product {
  id?: number;
  title: string;
  price: number;
  category: string;
  stock: number;
}

export type StockTone = 'ok' | 'low' | 'out';

/** Статус наявності для бейджа. */
export function stockStatus(stock: number): { label: string; tone: StockTone } {
  if (stock <= 0) return { label: 'Немає в наявності', tone: 'out' };
  if (stock <= 5) return { label: `Лишилось ${stock}`, tone: 'low' };
  return { label: 'В наявності', tone: 'ok' };
}
