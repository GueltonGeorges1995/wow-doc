import { cleTache } from './taches.ts';

/** Contrôles bloquants d'un guide. Les règles complètes sont dans docs/agents/guides.md. */
export function erreursGuide(contenu: string, aujourdhui = new Date()): string[] {
  const erreurs: string[] = [];
  const [, entete = '', corps = ''] = contenu.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const champ = (nom: string) => entete.match(new RegExp(`^${nom}:[ \\t]*(.+)$`, 'm'))?.[1]?.trim();

  if (!champ('title')) erreurs.push('« title » manque dans l’en-tête');
  if (!champ('description')) erreurs.push('« description » manque dans l’en-tête');

  const date = champ('verifieLe');
  if (!date) erreurs.push('« verifieLe » manque dans l’en-tête');
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) erreurs.push('« verifieLe » doit être une date AAAA-MM-JJ');
  else if (Date.parse(date) > aujourdhui.getTime()) erreurs.push('« verifieLe » est dans le futur');

  const sections = corps.split(/^## /m).slice(1);
  const derniere = sections.at(-1) ?? '';
  if (!/^Sources\s*\n/.test(derniere)) erreurs.push('la dernière section doit être « ## Sources »');
  else if (!/\]\(https?:\/\//.test(derniere)) erreurs.push('« Sources » ne contient aucun lien');

  if (/<style|\bstyle=/.test(corps)) erreurs.push('pas de style dans un guide : il va dans un composant ou dans site.css');
  if (/title="À vérifier/.test(corps)) erreurs.push('utiliser <AVerifier> pour les informations non confirmées');
  if (/(?<!rendez-)(?<!\p{L})(vous|votre|vos)(?!\p{L})/iu.test(corps)) erreurs.push('tutoyer le lecteur (« vous », « votre » ou « vos » trouvé)');
  const taches = [...corps.matchAll(/^\s*- \[[ x]\] (.+)$/gm)].map((m) => cleTache(m[1]!));
  const doublon = taches.find((t, i) => taches.indexOf(t) !== i);
  if (doublon) erreurs.push(`deux tâches ont le même texte et se cocheraient ensemble : « ${doublon} »`);
  return erreurs;
}
