/** Une tâche est reconnue par son texte : en ajouter ou en déplacer ne décale pas les coches. */
export const cleTache = (texte: string) => texte.replace(/\s+/g, ' ').trim().toLowerCase();

export function lireCoches(brut: string | null): Set<string> {
  try {
    const v: unknown = JSON.parse(brut ?? '[]');
    return new Set(Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
}
