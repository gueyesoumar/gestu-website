import { ANSWERS, LINKS, MOMENTS, STORY_MODULES, type Answer, type StoryModule } from '../lib/monday';

type Child = Node | string;
function el(tag: string, className = '', ...children: Child[]): HTMLElement {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}
function button(label: string, className: string, onClick: () => void): HTMLElement {
  const node = el('button', className, label);
  node.setAttribute('type', 'button');
  node.addEventListener('click', onClick);
  return node;
}

export function startMonday(root: HTMLElement): void {
  const time = root.querySelector<HTMLElement>('[data-time]');
  const live = root.querySelector<HTMLElement>('[data-live]');
  const lines = [...root.querySelectorAll<SVGPathElement>('[data-line]')];
  const states = [...root.querySelectorAll<HTMLElement>('[data-state]')];
  if (!time || !live) return;
  const level = root.dataset.heading ?? 'h3';
  let path: StoryModule[] = [];
  let answers: Answer[] = [];

  /** Affiche une étape et y place la lecture, sans déplacer la page si l'expérience est déjà visible. */
  const show = (clock: string, nodes: Child[], move: boolean): void => {
    time.textContent = clock;
    live.replaceChildren(...nodes);
    if (!move) return;
    const target = live.querySelector<HTMLElement>('[data-focus]');
    target?.setAttribute('tabindex', '-1');
    target?.focus({ preventScroll: true });
    if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start' });
  };
  const heading = (text: string): HTMLElement => {
    const node = el(level, '', text);
    node.dataset.focus = '';
    return node;
  };
  const drawPrint = (): void => {
    lines.forEach((line, i) => {
      const answer = answers[i];
      if (answer === undefined) delete line.dataset.answer;
      else line.dataset.answer = String(answer);
    });
    states.forEach((state, i) => {
      const answer = answers[i];
      state.textContent = (answer === undefined ? MOMENTS[i]?.time : ANSWERS[answer]?.state) ?? '';
    });
  };

  const scene = (move: boolean): void => {
    const moment = MOMENTS[answers.length];
    if (!moment) return finish();
    drawPrint();
    const choices = moment.choices.map(({ module, label }) => button(label, '', () => { path.push(module); react(); }));
    const intro = answers.length ? [] : [el('p', 'soft', "Situation fictive. Trois décisions, deux minutes, et aucune mauvaise réponse.")];
    show(moment.time, [heading(moment.scene), el('p', 'ask', moment.ask), el('div', 'choices', ...choices), ...intro], move);
  };

  const react = (): void => {
    const index = answers.length;
    const moment = MOMENTS[index];
    const current = path[index];
    const previous = path[index - 1];
    if (!moment || !current) return;
    const module = STORY_MODULES[current];
    const seen = path.filter((item) => item === current).length - 1;
    const reaction = el('p', '', module.reactions[seen] ?? module.reactions[0]);
    reaction.dataset.focus = '';
    const name = el('b', '', `Gëstu ${module.name}`);
    name.style.color = module.color;
    const link = previous && previous !== current ? LINKS[[previous, current].sort().join('|')] : undefined;
    const replies = ANSWERS.map(({ value, label }) => button(label, '', () => { answers.push(value); scene(true); }));
    show(moment.time, [
      el('div', 'reaction', name, reaction, ...(link ? [el('p', 'link', link)] : [])),
      el('div', 'you', el(level, '', 'Et chez vous ?'), el('p', 'ask', moment.question), el('div', 'answers', ...replies)),
    ], true);
  };

  const finish = (): void => {
    drawPrint();
    const todo = MOMENTS.map((moment, i) => ({ ...moment.next, weight: answers[i] ?? 0 })).filter(({ weight }) => weight > 0).sort((a, b) => b.weight - a.weight);
    const summary = ['Reste à la garder ainsi, lundi après lundi.', 'Une ligne peut encore se renforcer.', 'Deux lignes peuvent se renforcer. Commencez par la première.', 'Trois lignes peuvent se renforcer. Commencez par la première.'][todo.length] ?? '';
    const contact = el('a', 'btn', 'En parler avec nous');
    contact.setAttribute('href', '/contact');
    const list = el('ul', 'todo', ...todo.map(({ action, by }) => el('li', '', el('strong', '', action), el('span', '', by))));
    list.setAttribute('role', 'list');
    show('17 h 05', [
      heading(`Votre empreinte de confiance ${todo.length ? 'prend forme' : 'est nette'}.`),
      el('p', 'ask', summary),
      ...(todo.length ? [list] : []),
      el('div', 'actions', contact, button('Rejouer autrement', 'btn btn-line', () => { path = []; answers = []; scene(true); })),
      el('p', 'soft', 'Un point de départ pour réfléchir, pas une évaluation. Vos réponses restent dans votre navigateur.'),
    ], true);
  };

  scene(false);
}
