import { useState } from "react";
import data from "../data/menu.json";
import { fcfa, type Dish } from "../domain/cart";

const dishes: Dish[] = data;
const categories = [...new Set(["Coups de cœur", ...dishes.map(d => d.category)])];
const norm = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function Menu({ onAdd }: { onAdd: (d: Dish, price: number) => void }) {
  const [category, setCategory] = useState(categories[0]);
  const [query, setQuery] = useState("");
  const shown = dishes.filter(d => (query ? norm(d.name).includes(norm(query)) : d.category === category));
  return (
    <section id="carte">
      <h2>La carte</h2>
      <input type="search" aria-label="Rechercher un plat" placeholder="Rechercher un plat" value={query} onChange={e => setQuery(e.target.value)} />
      <nav className="tabs">
        {categories.map(c => <button key={c} aria-pressed={!query && c === category} onClick={() => { setCategory(c); setQuery(""); }}>{c}</button>)}
      </nav>
      {!shown.length && <p>Aucun plat trouvé. Essayez un autre mot.</p>}
      <ul className="grid">
        {shown.map(d => (
          <li key={d.id} className={d.image ? "card" : "row"}>
            {d.image && <img src={`./images/${d.image}`} alt={d.name} loading="lazy" />}
            <span>{d.name}</span>
            <span className="prices">{d.prices.map(p => <button key={p} onClick={() => onAdd(d, p)} aria-label={`Ajouter ${d.name} à ${fcfa(p)}`}>{fcfa(p)} +</button>)}</span>
          </li>
        ))}
      </ul>
      <p className="note">BDF : bol de frites. TG : tarif de gros (à partir de 25 pièces). TD : tarif de détail.</p>
    </section>
  );
}
