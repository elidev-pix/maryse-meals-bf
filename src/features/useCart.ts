import { useEffect, useState } from "react";
import { change, type Dish, type Line } from "../domain/cart";
const KEY = "maryse-cart";
const load = (): Line[] => { try { return JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { return []; } };
export function useCart() {
  const [lines, setLines] = useState<Line[]>(load);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* stockage indisponible */ } }, [lines]);
  return { lines, add: (d: Dish, price: number, delta = 1) => setLines(l => change(l, d, price, delta)),
    step: (key: string, delta: number) => setLines(l => l.map(x => (x.key === key ? { ...x, qty: x.qty + delta } : x)).filter(x => x.qty > 0)) };
}
