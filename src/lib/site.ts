/** Informations de l'entreprise. Tant qu'un champ vaut null, la mise en production est bloquée. */
interface Company {
  email: string | null;
  phone: string | null;
  address: string | null;
  legalName: string | null;
  registration: string | null;
  publisher: string | null;
}

export const COMPANY: Company = {
  email: 'contact@gestugroup.com',
  phone: '+221 71 098 28 28',
  address: 'Cité des Jeunes Cadres Lébous, Yoff Océan, Dakar, Sénégal',
  legalName: 'Gëstu Group, SAS',
  registration: null,
  publisher: 'Seydina Oumar Gueye',
};

const LABELS: Record<keyof Company, string> = {
  email: 'Adresse e-mail de contact',
  phone: 'Téléphone',
  address: 'Adresse postale',
  legalName: 'Raison sociale et forme juridique',
  registration: 'NINEA et RCCM',
  publisher: 'Responsable de la publication',
};

const missing = (Object.keys(COMPANY) as (keyof Company)[]).filter((key) => COMPANY[key] === null);

if (process.env.VERCEL_ENV === 'production' && missing.length > 0) {
  throw new Error(`Informations à compléter dans src/lib/site.ts : ${missing.join(', ')}`);
}

/** Valeur à afficher, ou repère visible entre crochets si elle manque. */
export function company(key: keyof Company): string {
  return COMPANY[key] ?? `[${LABELS[key]}]`;
}

export const APP_URL = 'https://app.gestugroup.com';
export const DOCS_URL = 'https://docs.gestugroup.com';

export type ModuleKey = 'comply' | 'regul' | 'risk' | 'policy';

export const MODULES: Record<ModuleKey, { name: string; topic: string; color: string; href: string }> = {
  comply: { name: 'Comply', topic: 'Audit et conformité', color: '#40916c', href: '/etp/comply' },
  regul: { name: 'Regul', topic: 'Supervision', color: '#d4a843', href: '/etp/regul' },
  risk: { name: 'Risk', topic: 'Gestion des risques', color: '#e07a5f', href: '/etp/risk' },
  policy: { name: 'Policy', topic: 'Politiques', color: '#7b68ee', href: '/etp/policy' },
};

export interface Link {
  label: string;
  href: string;
}

export const ETP_NAV: Link[] = [
  { label: "Vue d'ensemble", href: '/etp' },
  ...Object.values(MODULES).map(({ name, href }) => ({ label: name, href })),
];

export const AUDIENCE_NAV: Link[] = [
  { label: 'Cabinets', href: '/cabinets' },
  { label: 'Entreprises et banques', href: '/entreprises' },
  { label: 'Autorités et régulateurs', href: '/regulateurs' },
];

export type NavKey = 'etp' | 'conseil' | 'public' | 'a-propos';

export const MAIN_NAV: (Link & { key: NavKey })[] = [
  { key: 'etp', label: 'Gëstu ETP', href: '/etp' },
  { key: 'conseil', label: 'Conseil', href: '/conseil' },
  { key: 'public', label: 'Pour qui', href: '/cabinets' },
  { key: 'a-propos', label: 'À propos', href: '/a-propos' },
];
