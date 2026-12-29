/** Cas client Grant Thornton Technologies. Chaque texte doit être validé par eux avant d'être renseigné. */
interface CaseStudy {
  activity: string | null;
  modules: string | null;
  since: string | null;
  need: string | null;
  usage: string | null;
  result: string | null;
  quote: string | null;
  author: string | null;
}

export const GTT_CASE: CaseStudy = {
  activity: null,
  modules: null,
  since: null,
  need: null,
  usage: null,
  result: null,
  quote: null,
  author: null,
};

const LABELS: Record<keyof CaseStudy, string> = {
  activity: 'Activité',
  modules: 'Modules utilisés',
  since: 'Date de début',
  need: 'Ce que le cabinet cherchait à améliorer',
  usage: 'Les missions menées dans la plateforme et les équipes concernées',
  result: 'Un ou deux effets constatés',
  quote: 'Citation validée',
  author: 'Nom et fonction',
};

const complete = Object.values(GTT_CASE).every((value) => value !== null);

/** En production, la section et le lien qui y mène restent masqués tant que le cas est incomplet. */
export const SHOW_GTT_CASE = complete || process.env.VERCEL_ENV !== 'production';

export function gtt(key: keyof CaseStudy): string {
  return GTT_CASE[key] ?? `[${LABELS[key]}]`;
}
