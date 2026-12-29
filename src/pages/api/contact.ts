import type { APIRoute } from 'astro';
import { CONTACT_FROM, CONTACT_TO, RESEND_API_KEY } from 'astro:env/server';
import { parseContact, type ContactRequest } from '../../lib/contact';

export const prerender = false;

const UNAVAILABLE = "Votre demande n'a pas pu être envoyée. Réessayez dans quelques minutes.";

function reply(request: Request, status: number, error?: string): Response {
  if (request.headers.get('accept')?.includes('application/json')) {
    return Response.json(error ? { error } : { ok: true }, { status });
  }
  // Sans JavaScript, le navigateur envoie le formulaire lui-même.
  if (!error) return new Response(null, { status: 303, headers: { Location: '/merci' } });
  return new Response(`${error} Revenez à la page précédente pour corriger votre demande.`, {
    status,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

async function send(contact: ContactRequest, apiKey: string, to: string): Promise<boolean> {
  const text = [
    `Nom : ${contact.name}`,
    `E-mail : ${contact.email}`,
    `Organisation : ${contact.organization}`,
    `Profil : ${contact.profile}`,
    `Demande : ${contact.topic}`,
    '',
    contact.message || '(aucun message)',
  ].join('\n');
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: [to],
      reply_to: contact.email,
      subject: `Site : ${contact.topic} (${contact.organization})`,
      text,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) console.error('[contact] Resend a répondu', response.status, await response.text());
  return response.ok;
}

export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(request, 400, "Votre demande n'a pas pu être lue.");
  }
  // Champ invisible pour une personne : rempli, il signale un robot.
  if (form.get('website')) return reply(request, 200);

  const parsed = parseContact(form);
  if (!parsed.ok) return reply(request, 400, parsed.error);

  if (!RESEND_API_KEY || !CONTACT_TO) {
    console.error('[contact] RESEND_API_KEY ou CONTACT_TO manquante');
    return reply(request, 503, UNAVAILABLE);
  }
  try {
    if (await send(parsed.value, RESEND_API_KEY, CONTACT_TO)) return reply(request, 200);
  } catch (error) {
    console.error('[contact]', error instanceof Error ? error.message : error);
  }
  return reply(request, 502, UNAVAILABLE);
};
