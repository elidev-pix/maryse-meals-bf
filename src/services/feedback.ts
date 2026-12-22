export async function sendFeedback(params: Record<string, string>) {
  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ service_id: "service_5bqv7x6", template_id: "template_lz3q61l", user_id: "Ju3MFZidmgfGQY7V7", template_params: params }),
  });
  if (!res.ok) throw new Error(await res.text());
}
