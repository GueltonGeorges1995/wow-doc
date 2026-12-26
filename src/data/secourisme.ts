export const COMPETENCE_MAX = 300;

export interface Tissu {
  nom: string;
  /** Forme utilisée dans « 2 laine par bandage ». */
  unite: string;
  couleur: string;
  objet: number;
  de: number;
  a: number;
}

export interface Etape {
  de: number;
  a: number;
  bandage: string;
  fabrications: number;
  tissuParBandage: number;
  tissu: number;
  arret: Arret;
}

export type Arret = 'ville' | 'arathi' | 'theramore';

export const TISSUS: Tissu[] = [
  { nom: 'Lin', unite: 'lin', couleur: '#eadbb4', objet: 2589, de: 1, a: 80 },
  { nom: 'Laine', unite: 'laine', couleur: '#b9c7a6', objet: 2592, de: 80, a: 150 },
  { nom: 'Soie', unite: 'soie', couleur: '#f4c9a8', objet: 4306, de: 150, a: 210 },
  { nom: 'Tisse-mage', unite: 'tisse-mage', couleur: '#9cc3ee', objet: 4338, de: 210, a: 260 },
  { nom: 'Étoffe runique', unite: 'étoffe runique', couleur: '#c9b0ea', objet: 14047, de: 260, a: 300 },
];

const etape = (
  de: number, a: number, bandage: string, fabrications: number,
  tissuParBandage: number, tissu: number, arret: Arret,
): Etape => ({ de, a, bandage, fabrications, tissuParBandage, tissu, arret });

export const ETAPES: Etape[] = [
  etape(1, 40, 'Bandage en lin', 50, 1, 0, 'ville'),
  etape(40, 80, 'Bandage épais en lin', 65, 2, 0, 'ville'),
  etape(80, 115, 'Bandage en laine', 55, 1, 1, 'ville'),
  etape(115, 150, 'Bandage épais en laine', 54, 2, 1, 'ville'),
  etape(150, 180, 'Bandage en soie', 47, 1, 2, 'arathi'),
  etape(180, 210, 'Bandage épais en soie', 47, 2, 2, 'arathi'),
  etape(210, 225, 'Bandage en tisse-mage', 19, 1, 3, 'arathi'),
  etape(225, 240, 'Bandage en tisse-mage', 29, 1, 3, 'theramore'),
  etape(240, 260, 'Bandage épais en tisse-mage', 30, 2, 3, 'theramore'),
  etape(260, 290, 'Bandage en étoffe runique', 47, 1, 4, 'theramore'),
  etape(290, 300, 'Bandage épais en étoffe runique', 15, 2, 4, 'theramore'),
];

export const lienObjet = (id: number) => `https://www.wowhead.com/forever/fr/item=${id}`;

/** Position d'une compétence sur la bande de tissu, en pourcentage. */
export const position = (c: number) => ((c - 1) / (COMPETENCE_MAX - 1)) * 100;

/** Ramène une saisie à une compétence valide, de 1 à 300. */
export const normaliser = (v: unknown) =>
  Math.min(COMPETENCE_MAX, Math.max(1, Math.round(Number(v)) || 1));

export function fabricationsRestantes(e: Etape, c: number): number {
  if (c >= e.a) return 0;
  if (c <= e.de) return e.fabrications;
  return Math.ceil((e.fabrications * (e.a - c)) / (e.a - e.de));
}

export function tissusRestants(c: number): number[] {
  const total = TISSUS.map(() => 0);
  for (const e of ETAPES) total[e.tissu]! += fabricationsRestantes(e, c) * e.tissuParBandage;
  return total;
}

export const estEnCours = (e: Etape, c: number) => c >= e.de && c < e.a;

export function prochaineEtape(c: number): string {
  const e = ETAPES.find((x) => c < x.a);
  if (!e) return '300 atteint : ton secourisme est au maximum.';
  const rappel =
    c >= 125 && c < 150 ? ' Tu peux déjà acheter les livres en Arathi.'
    : c === 150 ? ' Il te faut d’abord le livre Expert de Deneb Walker.'
    : c === 225 ? ' Fais d’abord la quête Triage à Theramore.'
    : '';
  return `Maintenant : environ ${fabricationsRestantes(e, c)} × ${e.bandage.toLowerCase()} pour atteindre ${e.a}.${rappel}`;
}
