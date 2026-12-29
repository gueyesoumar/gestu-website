interface CaseStudy {
  activity: string;
  modules: string;
  /** Facultatif : la ligne disparaît tant que la date n'est pas connue. */
  since: string | null;
  need: string;
  usage: string;
  result: string;
  /** Facultatif : uniquement des propos tenus et validés par leur auteur. */
  quote: { text: string; author: string } | null;
}

export const GTT_CASE: CaseStudy = {
  activity: "Conseil et audit des systèmes d'information, cybersécurité, transformation numérique",
  modules: 'Comply',
  since: null,
  need: "Une mission d'audit ou de mise en conformité réunit plusieurs consultants, un client et de nombreux documents. Le cabinet voulait donner à ses équipes un cadre de travail commun, quel que soit le référentiel.",
  usage: "Gëstu ETP est en production au cabinet. Les équipes y préparent leurs missions, évaluent les contrôles, recueillent les preuves auprès du client et produisent le rapport.",
  result: "Les échanges, les preuves, les constats et le rapport d'une mission sont réunis au même endroit. Le cabinet et son client suivent l'avancement à partir des mêmes informations.",
  quote: null,
};

/** À passer à true seulement quand Grant Thornton Technologies a validé tous les textes ci-dessus. */
export const GTT_CASE_APPROVED: boolean = false;

/** En production, la section et le lien qui y mène restent masqués tant que le texte n'est pas validé. */
export const SHOW_GTT_CASE = GTT_CASE_APPROVED || process.env.VERCEL_ENV !== 'production';
