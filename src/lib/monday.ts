/** Scénario fictif « Lundi, 8 h 47 ». Chaque réaction correspond à une fonction présente en production. */
export type StoryModule = 'risk' | 'policy' | 'comply';
export type Answer = 0 | 1 | 2;
export interface Moment {
  time: string;
  scene: string;
  ask: string;
  choices: { module: StoryModule; label: string }[];
  question: string;
  line: string;
  next: { action: string; by: string };
}

export const STORY_MODULES: Record<StoryModule, { name: string; color: string; reactions: [string, string, string] }> = {
  risk: { name: 'Risk', color: '#e98b72', reactions: [
    'Le risque « fuite de données clients » est réévalué : il monte.',
    'La carte des risques montre sa gravité et ce qui le réduit déjà.',
    'Le risque reste suivi, avec le traitement choisi pour le réduire.',
  ] },
  policy: { name: 'Policy', color: '#a49bf5', reactions: [
    "La politique « Appareils mobiles » s'applique, mais sa date de révision est passée.",
    'Elle demande de signaler toute perte et de chiffrer les appareils.',
    "Une nouvelle version est rédigée, puis approuvée avant d'être appliquée.",
  ] },
  comply: { name: 'Comply', color: '#74c69d', reactions: [
    "Deux contrôles portent sur les appareils mobiles. Il manque la preuve du chiffrement.",
    "L'écart est noté, avec un plan d'action pour le corriger.",
    'Le prochain audit vérifiera que la règle est bien appliquée.',
  ] },
};

/** Lien entre deux modules choisis à la suite ; clés triées par ordre alphabétique. */
export const LINKS: Record<string, string> = {
  'policy|risk': "Dans Gëstu ETP, une politique se relie aux risques qu'elle réduit.",
  'comply|risk': "Dans Gëstu ETP, un constat d'audit peut rejoindre le registre des risques.",
  'comply|policy': "Dans Gëstu ETP, une politique approuvée peut servir de preuve lors d'un audit.",
};

export const MOMENTS: [Moment, Moment, Moment] = [
  {
    time: '8 h 47',
    scene: 'Un ordinateur portable contenant des données clients a disparu.',
    ask: 'Que faites-vous en premier ?',
    choices: [{ module: 'risk', label: 'Mesurer ce que nous risquons' }, { module: 'policy', label: 'Relire ce que disent nos règles' }, { module: 'comply', label: 'Vérifier nos obligations' }],
    question: 'Vos équipes sauraient-elles qui prévenir ?',
    line: 'Réagir',
    next: { action: 'Former les équipes aux bons réflexes', by: 'Formation' },
  },
  {
    time: '10 h 15',
    scene: 'La direction se réunit dans une heure. Elle veut comprendre.',
    ask: 'Que lui montrez-vous ?',
    choices: [{ module: 'risk', label: 'Ce qui est en jeu' }, { module: 'policy', label: 'Ce que nous avions prévu' }, { module: 'comply', label: 'Ce que nous devons corriger' }],
    question: 'Sauriez-vous dire rapidement ce qui est exposé ?',
    line: 'Mesurer',
    next: { action: 'Établir la carte de vos risques', by: 'Conseil et Gëstu Risk' },
  },
  {
    time: '16 h 30',
    scene: 'La situation est maîtrisée. Reste à éviter que cela recommence.',
    ask: 'Par où commencez-vous ?',
    choices: [{ module: 'policy', label: 'Faire évoluer la règle' }, { module: 'risk', label: "Garder ce risque à l'œil" }, { module: 'comply', label: 'Vérifier sur le terrain' }],
    question: 'Vos règles sont-elles à jour et connues de tous ?',
    line: 'Prévenir',
    next: { action: 'Mettre vos règles à jour et les faire vivre', by: 'Conseil et Gëstu Policy' },
  },
];
export const ANSWERS: { value: Answer; label: string; state: string }[] = [
  { value: 0, label: 'Oui, clairement', state: 'nette' },
  { value: 1, label: 'En partie', state: 'partielle' },
  { value: 2, label: 'Pas encore', state: 'à construire' },
];
