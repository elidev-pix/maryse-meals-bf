import { total, fcfa } from "./domain/cart";
import { Cart } from "./features/Cart";
import { Feedback } from "./features/Feedback";
import { Menu } from "./features/Menu";
import { useCart } from "./features/useCart";
import { whatsappUrl } from "./services/order";

export function App() {
  const { lines, add, step } = useCart();
  return (
    <>
      <header>
        <nav><img src="./images/meals_logo.jpg" alt="Maryse's Meals" /><a href="#carte">La carte</a><a href="#apropos">À propos</a><a href="#contact">Contact</a></nav>
        <h1>Essayé, c’est l’adopter.<br />Croyez-moi 😋</h1>
        <p>Plats, pâtisseries et gâteaux faits maison à Karpala, Ouagadougou.</p>
        <a className="cta light" href="#carte">Composer ma commande</a>
      </header>
      <main>
        <div className="shop"><Menu onAdd={add} /><Cart lines={lines} step={step} /></div>
        <section id="apropos" className="about">
          <img src="./images/person_img.jpeg" alt="Maryse" loading="lazy" />
          <div><h2>Salut 👋 je suis Maryse</h2><p>Chaque plat est préparé avec passion, créativité et des ingrédients de qualité. Anniversaire, mariage, fête entre amis ou simple envie de se faire plaisir : nous avons ce qu’il vous faut.</p></div>
        </section>
        <Feedback />
      </main>
      <footer id="contact">
        <p>Ouagadougou, Karpala</p>
        <p><a href="tel:+22660131275">+226 60 13 12 75</a> ou <a href="tel:+22657233880">57 23 38 80</a></p>
        <p><a href="mailto:tamalgomaryse@gmail.com">tamalgomaryse@gmail.com</a></p>
        <p><a href={whatsappUrl()}>WhatsApp</a> <a href="https://www.snapchat.com/add/tamalgomaryseas">Snapchat</a> <a href="https://vm.tiktok.com/ZMAMnSUqV/">TikTok</a></p>
        <small>© 2026 Maryse’s Meals. Design par elidev-pix.</small>
      </footer>
      {!!lines.length && <a className="bar" href="#commande">Voir ma commande : {fcfa(total(lines))}</a>}
    </>
  );
}
