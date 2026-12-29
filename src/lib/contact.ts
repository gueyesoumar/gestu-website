/** Champs du formulaire de contact, partagés par la page et par l'envoi. */
export const PROFILES = [
  "Cabinet d'audit ou de conseil",
  'Entreprise',
  'Banque ou assurance',
  'Autorité ou régulateur',
  'Administration publique',
  'Autre',
] as const;

export const TOPICS = [
  'Voir une démonstration',
  'Être accompagné par un expert',
  'Former mes équipes',
  'Autre demande',
] as const;

export const LIMITS = { name: 120, email: 200, organization: 160, message: 4000 } as const;

export interface ContactRequest {
  name: string;
  email: string;
  organization: string;
  profile: string;
  topic: string;
  message: string;
}

export type ContactResult = { ok: true; value: ContactRequest } | { ok: false; error: string };

function read(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

/** Une seule ligne : évite d'injecter des en-têtes ou de fausses lignes dans l'e-mail. */
const oneLine = (value: string): string => value.replace(/\s+/g, ' ');

export function parseContact(form: FormData): ContactResult {
  const value: ContactRequest = {
    name: oneLine(read(form, 'name')),
    email: read(form, 'email'),
    organization: oneLine(read(form, 'organization')),
    profile: read(form, 'profile'),
    topic: read(form, 'topic'),
    message: read(form, 'message'),
  };
  if (!value.name || !value.organization) {
    return { ok: false, error: 'Indiquez votre nom et votre organisation.' };
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(value.email)) {
    return { ok: false, error: 'Vérifiez votre adresse e-mail.' };
  }
  const tooLong = (Object.keys(LIMITS) as (keyof typeof LIMITS)[]).some((k) => value[k].length > LIMITS[k]);
  if (tooLong) return { ok: false, error: 'Votre message est trop long.' };
  const known = (list: readonly string[], item: string): boolean => list.includes(item);
  if (!known(PROFILES, value.profile) || !known(TOPICS, value.topic)) {
    return { ok: false, error: 'Choisissez votre profil et votre demande dans les listes.' };
  }
  return { ok: true, value };
}
