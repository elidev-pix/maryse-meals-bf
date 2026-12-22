import { fcfa, total, type Line } from "../domain/cart";
export const PHONE = "22660131275";
export function whatsappUrl(lines: Line[] = []) {
  if (!lines.length) return `https://wa.me/${PHONE}`;
  const text = ["Bonjour Maryse, je souhaite commander :", ...lines.map(l => `• ${l.qty} × ${l.name} (${fcfa(l.price)})`), `Total : ${fcfa(total(lines))}`].join("\n");
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
}
