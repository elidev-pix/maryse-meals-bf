import { useState, type FormEvent } from "react";
import { sendFeedback } from "../services/feedback";

export function Feedback() {
  const [status, setStatus] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("Envoi…");
    try {
      await sendFeedback(Object.fromEntries(new FormData(form)) as Record<string, string>);
      form.reset();
      setStatus("Commentaire envoyé.");
    } catch { setStatus("L’envoi a échoué. Vérifiez la connexion et réessayez."); }
  }
  return (
    <form onSubmit={submit}>
      <h2>Laissez un commentaire</h2>
      <input name="user_name" placeholder="Nom" required />
      <input name="user_surname" placeholder="Prénom" required />
      <input name="user_email" type="email" placeholder="Email" required />
      <textarea name="message" placeholder="Commentaire" rows={4} required />
      <button className="cta" disabled={status === "Envoi…"}>Envoyer le commentaire</button>
      <p role="status">{status}</p>
    </form>
  );
}
