export interface Dish { id: string; category: string; name: string; prices: number[]; image?: string }
export interface Line { key: string; name: string; price: number; qty: number }

export function change(lines: Line[], dish: Dish, price: number, delta: number): Line[] {
  const key = `${dish.id}:${price}`;
  const found = lines.find(l => l.key === key);
  if (!found) return delta > 0 ? [...lines, { key, name: dish.name, price, qty: delta }] : lines;
  return lines.map(l => (l.key === key ? { ...l, qty: l.qty + delta } : l)).filter(l => l.qty > 0);
}
export const total = (lines: Line[]) => lines.reduce((s, l) => s + l.price * l.qty, 0);
export const fcfa = (n: number) => `${n.toLocaleString("fr-FR")} F`;
