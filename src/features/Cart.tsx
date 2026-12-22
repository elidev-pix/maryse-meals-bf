import { fcfa, total, type Line } from "../domain/cart";
import { whatsappUrl } from "../services/order";

export function Cart({ lines, step }: { lines: Line[]; step: (key: string, delta: number) => void }) {
  return (
    <aside id="commande">
      <h2>Ma commande</h2>
      {!lines.length && <p>Touchez un prix dans la carte pour ajouter un plat.</p>}
      <ul>
        {lines.map(l => (
          <li key={l.key}>
            <span>{l.name}<small>{fcfa(l.price)}</small></span>
            <button aria-label={`Retirer un ${l.name}`} onClick={() => step(l.key, -1)}>−</button>
            <b>{l.qty}</b>
            <button aria-label={`Ajouter un ${l.name}`} onClick={() => step(l.key, 1)}>+</button>
          </li>
        ))}
      </ul>
      {!!lines.length && <><p className="total">Total <b>{fcfa(total(lines))}</b></p><a className="cta" href={whatsappUrl(lines)} target="_blank" rel="noreferrer">Commander sur WhatsApp</a></>}
    </aside>
  );
}
