#!/usr/bin/env node
// Traductions FR → EN par copier-coller dans Claude. On écrit en français, l'outil fait le suivi.
//   preparer        écrit traductions/a-coller.txt (seulement les passages nouveaux ou modifiés)
//   appliquer       lit traductions/reponse.txt, contrôle, met à jour les fichiers anglais
//   statut          état détaillé          verifier   idem, erreur s'il reste un problème (utilisé par le build)
//   valider <clé>   valide une traduction faite ou corrigée à la main
//   initialiser     une seule fois : valide les traductions existantes qui passent les contrôles
// Mémoire (à versionner avec Git) : outils/memoire/. Elle garde l'empreinte de chaque passage français traduit.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import yaml from "js-yaml";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const p = (...x) => path.join(RACINE, ...x);
const CONTENU = p("src", "contenu"), DONNEES = p("src", "donnees"), MEMOIRE = p("outils", "memoire"), TRAVAIL = p("traductions");
const TYPES = ["journal", "projets", "pages"];
const LOT_MAX = 9000; // caractères de français par envoi (offre gratuite de Claude)
const CHAMPS = ["title", "description", "portraitAlt", "tech"]; // en-têtes traduits
const COPIES = ["date", "tags", "status", "year", "featured", "demo", "github", "image", "portrait", "typeOg", "noindex"];

const texte = (f) => fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
const ecrire = (f, t) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, t); };
const json = (f, defaut) => (fs.existsSync(f) ? JSON.parse(texte(f)) : defaut);
const ecrireJson = (f, v) => ecrire(f, JSON.stringify(v, null, 2) + "\n");
const h = (s) => createHash("sha256").update(String(s).trim()).digest("hex").slice(0, 12);
const rel = (f) => path.relative(RACINE, f).replaceAll("\\", "/");

// ── Markdown
function lire(f) {
  const brut = texte(f);
  const m = brut.match(/^---\n([\s\S]*?)\n---[ \t]*\n?([\s\S]*)$/);
  let champs = {}, erreur = "";
  try { champs = (m && yaml.load(m[1], { schema: yaml.JSON_SCHEMA })) || {}; }
  catch (e) { erreur = `en-tête illisible (${e.reason || e.message})`; }
  return { fichier: f, champs, erreur, entete: m ? m[1] : "", corps: (m ? m[2] : brut).trim() };
}

// Découpe en passages (lignes vides), sans jamais couper un bloc de code.
export function decouper(corps) {
  const blocs = [];
  let courant = [], cloture = null;
  for (const l of corps.split("\n")) {
    const f = l.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (f && !cloture) cloture = f[1];
    else if (f && f[1][0] === cloture[0] && f[1].length >= cloture.length && !f[2].trim()) cloture = null;
    if (!cloture && !l.trim()) { if (courant.length) blocs.push(courant.join("\n")); courant = []; }
    else courant.push(l);
  }
  if (courant.length) blocs.push(courant.join("\n"));
  return blocs;
}

const valeur = (v) => (Array.isArray(v) ? v.join(" | ") : v == null ? "" : String(v));

function lister(racine, anglais) {
  const sortie = [];
  for (const type of TYPES) {
    const d = path.join(racine, type);
    if (!fs.existsSync(d)) continue;
    for (const nom of fs.readdirSync(d).filter((n) => n.endsWith(".md")).sort()) {
      const c = lire(path.join(d, nom));
      c.type = type;
      c.slug = nom.slice(0, -3);
      c.cle = c.champs.translationKey || (anglais ? "" : c.slug);
      c.brouillon = String(c.champs.draft) === "true";
      sortie.push(c);
    }
  }
  return sortie;
}
const sources = () => lister(CONTENU, false);
const cibles = () => lister(path.join(CONTENU, "en"), true);
const memoireDe = (cle) => path.join(MEMOIRE, `${cle}.json`);

// Passages français d'un contenu : [{id, fr}]
const passages = (f) => [
  ...CHAMPS.filter((c) => valeur(f.champs[c])).map((c) => ({ id: c, fr: valeur(f.champs[c]) })),
  ...decouper(f.corps).map((b, i) => ({ id: `bloc${i}`, fr: b })),
];

// Traductions déjà connues : empreinte FR → texte EN (relu dans le fichier anglais actuel, les retouches sont gardées).
function connues(e, mem) {
  const map = new Map();
  if (!e || !mem) return map;
  for (const [c, empreinte] of Object.entries(mem.champs)) if (valeur(e.champs[c])) map.set(empreinte, valeur(e.champs[c]));
  const blocs = decouper(e.corps);
  if (blocs.length === mem.blocs.length) mem.blocs.forEach((x, i) => map.set(x, blocs[i]));
  return map;
}

// ── Liens : le français garde ses liens, l'outil les convertit vers l'adresse anglaise.
function routes(slugsEnAttente = {}) {
  const i18n = json(p("src", "donnees", "i18n.json"));
  const map = new Map(Object.entries(i18n.fr.routes).map(([k, v]) => [v, i18n.en.routes[k]]));
  const en = new Map(cibles().map((e) => [e.cle, e.slug]));
  const dossier = { journal: ["/journal/", "/en/journal/"], projets: ["/projets/", "/en/projects/"], pages: ["/", "/en/"] };
  for (const f of sources()) {
    const slug = en.get(f.cle) || slugsEnAttente[f.cle];
    if (slug) map.set(dossier[f.type][0] + f.slug + "/", dossier[f.type][1] + slug + "/");
  }
  const tags = json(path.join(DONNEES, "nomsTags.json"), {});
  for (const [cle, v] of Object.entries(tags)) if (v.en) map.set(`${i18n.fr.routes.tags}${cle}/`, `${i18n.en.routes.tags}${v.en.toLowerCase().replace(/\s+/g, "-")}/`);
  return map;
}
const convertirLiens = (s, map) => s.replace(/(\]\(|href=")(\/[^)"#?\s]*)/g, (x, a, u) => a + (map.get(u) || u));

// ── Contrôle d'un passage
const signature = (s) => ({
  "niveau de titre": (s.match(/^#{1,6}(?= )/gm) || []).join(),
  "blocs de code": (s.match(/^\s*(```|~~~)/gm) || []).length,
  "liens": (s.match(/\]\(|href="/g) || []).length,
  "puces": (s.match(/^\s*([-*+]|\d+\.) /gm) || []).length,
  "lignes de tableau": (s.match(/^\|/gm) || []).length,
  "ancres": (s.match(/\bid="[^"]*"/g) || []).join(),
  "adresses externes": (s.match(/https?:\/\/[^)\s"'>]+/g) || []).map((u) => u.replace(/([?&])hl=[\w-]+/, "$1").replace(/\/(fr-fr|en-us|en-gb)\//i, "/")).sort().join(),
});
function controler(fr, en) {
  const pb = [];
  if (!en || !en.trim()) return ["traduction vide"];
  if (/\[À CONFIRMER|Traduction à venir/.test(en)) pb.push("il reste un « À CONFIRMER » ou un texte d'attente");
  const a = signature(fr), b = signature(en);
  for (const k in a) if (a[k] !== b[k]) pb.push(`${k} différent(es) entre français et anglais`);
  if (/\]\(\/(?!en\/)|href="\/(?!en\/)/.test(en)) pb.push("lien interne vers une page française (ou sans version anglaise)");
  const motsFr = en.match(/\b(les|une|est|avec|pour|dans|vous|que|sont|mais)\b/gi) || [];
  if (fr === en && fr.length > 80 && motsFr.length >= 4 && !/^\s*(```|~~~)/.test(fr)) pb.push("passage resté en français");
  return pb;
}

// ── Données courtes : tout objet { fr, en }, les citations et les tags
function donnees() {
  const sortie = [];
  const ajouter = (fichier, ou, fr, en, poser) => sortie.push({ fichier, ou, fr, en: en || "", poser });
  const paire = (fichier, ou, fr, en, parent, cle) => {
    if (typeof fr === "string") { if (fr) ajouter(fichier, ou, fr, en, (v) => { parent[cle] = v; }); }
    else if (fr && typeof fr === "object") for (const k of Object.keys(fr)) {
      if (["routes", "locale", "ogLocale"].includes(k)) continue;
      if (en[k] === undefined && typeof fr[k] === "object") en[k] = Array.isArray(fr[k]) ? [] : {};
      paire(fichier, `${ou}.${k}`, fr[k], en[k], en, k);
    }
  };
  const racines = {};
  for (const nom of ["citations", "erreurs404", "musique", "maintenant", "i18n"]) {
    const racine = (racines[nom] = json(path.join(DONNEES, `${nom}.json`)));
    const marcher = (o, ou) => {
      if (!o || typeof o !== "object") return;
      if ("fr" in o) {
        if (typeof o.fr === "string") paire(nom, ou, o.fr, o.en, o, "en");
        else { o.en ??= {}; paire(nom, ou, o.fr, o.en, o, "en"); }
      } else if (nom === "citations" && o.texte) ajouter(nom, ou, o.texte, o.en, (v) => { o.en = v; });
      else for (const [k, v] of Object.entries(o)) marcher(v, `${ou}.${k}`);
    };
    marcher(racine, nom);
  }
  const tags = (racines.nomsTags = json(path.join(DONNEES, "nomsTags.json"), {}));
  for (const f of sources()) for (const t of [].concat(f.champs.tags ?? [])) {
    if (!sortie.some((x) => x.ou === `tag.${t}`)) ajouter("nomsTags", `tag.${t}`, String(t), tags[t]?.en, (v) => { tags[t] = { en: v }; });
  }
  return { liste: sortie, racines };
}

// ── État global
export function etatTraductions() {
  const fr = sources(), en = cibles(), parCle = new Map(en.map((e) => [e.cle, e]));
  const lignes = [], anomalies = [];
  for (const c of [...fr, ...en]) if (c.erreur) anomalies.push(`${rel(c.fichier)} : ${c.erreur}`);
  for (const liste of [fr, en]) {
    const vus = new Set();
    for (const c of liste) { if (vus.has(c.cle)) anomalies.push(`${rel(c.fichier)} : translationKey en double (${c.cle})`); vus.add(c.cle); }
  }
  for (const e of en) if (!fr.some((f) => f.cle === e.cle)) anomalies.push(`${rel(e.fichier)} : aucun français pour la clé « ${e.cle} » (translationKey)`);
  const liens = routes();
  for (const f of fr) {
    const e = parCle.get(f.cle);
    const ligne = { cle: f.cle, type: f.type, fr: f, en: e, etat: "ok", details: [] };
    if (f.brouillon) { if (e && !e.brouillon) anomalies.push(`${rel(e.fichier)} : publié alors que le français est en brouillon (ajoutez « draft: true »)`); continue; }
    lignes.push(ligne);
    if (!e) { ligne.etat = "a-traduire"; continue; }
    if (e.brouillon) { ligne.etat = "brouillon"; continue; }
    const mem = json(memoireDe(f.cle));
    if (!mem) { ligne.etat = "non-validee"; continue; }
    const blocs = decouper(f.corps);
    const champs = CHAMPS.filter((c) => valeur(f.champs[c]));
    const nouveaux = blocs.filter((b) => !mem.blocs.includes(h(b))).length + champs.filter((c) => mem.champs[c] !== h(valeur(f.champs[c]))).length;
    if (nouveaux || blocs.map(h).join() !== mem.blocs.join()) {
      ligne.etat = "obsolete";
      ligne.details = [nouveaux ? `${nouveaux} passage(s) à traduire` : "passages déplacés ou supprimés"];
      continue;
    }
    const enBlocs = decouper(e.corps);
    if (enBlocs.length !== blocs.length) ligne.details.push(`${enBlocs.length} passages en anglais pour ${blocs.length} en français (lignes vides ?)`);
    else blocs.forEach((b, i) => controler(b, enBlocs[i]).forEach((x) => ligne.details.push(`passage ${i + 1} : ${x}`)));
    for (const c of champs) if (!valeur(e.champs[c])) ligne.details.push(`« ${c} » manque dans l'en-tête anglais`);
    for (const c of COPIES) if (JSON.stringify(f.champs[c]) !== JSON.stringify(e.champs[c])) ligne.details.push(`en-tête « ${c} » différent du français`);
    for (const [, u] of e.corps.matchAll(/\]\((\/en\/[^)#?\s]*\/)/g)) if (!u.startsWith("/en/tags/") && ![...liens.values()].includes(u)) ligne.details.push(`lien cassé : ${u}`);
    if (ligne.details.length) ligne.etat = "erreur";
  }
  const valides = new Set(json(memoireDe("_donnees"), []));
  const manquantes = donnees().liste.filter((d) => !d.en || (d.fichier !== "nomsTags" && !valides.has(h(d.fr)))).map((d) => d.ou);
  return { lignes, anomalies, donnees: manquantes };
}
export const problemes = (e) => e.lignes.filter((l) => l.etat !== "ok").length + e.anomalies.length + e.donnees.length;

const ETIQUETTES = { "a-traduire": "Pas encore de version anglaise.", obsolete: "Le français a changé.", "non-validee": "Traduction jamais validée.", brouillon: "La version anglaise est en brouillon.", erreur: "La version anglaise a un problème." };
function afficher(e) {
  const n = problemes(e);
  if (!n) return console.log(`Traductions : tout est à jour (${e.lignes.length} contenus).`);
  console.log(`\nPUBLICATION BLOQUÉE : ${n} problème(s)\n`);
  for (const l of e.lignes.filter((l) => l.etat !== "ok")) console.log(`${l.type}/${l.cle}\n  ${ETIQUETTES[l.etat]} ${l.details.slice(0, 5).join("\n  ")}`);
  for (const a of e.anomalies) console.log(a);
  for (const d of e.donnees) console.log(`données : ${d} (pas traduit ou français modifié)`);
  console.log("\nÀ faire : double-cliquez sur traduire.bat (ou : node outils/traductions.mjs preparer)");
}

// ── Préparer un lot
function preparer() {
  const attente = json(path.join(TRAVAIL, "en-attente.json"), {});
  const lot = [], vus = new Set();
  let taille = 0, reste = 0;
  const ajouter = (cle, fr, note) => {
    const id = `${cle}:${h(fr)}`;
    if (vus.has(id) || attente[id] !== undefined) return;
    vus.add(id);
    if (lot.length && taille + fr.length > LOT_MAX) return void reste++;
    taille += fr.length;
    lot.push({ n: lot.length + 1, id, cle, fr, note });
  };
  const en = new Map(cibles().map((e) => [e.cle, e]));
  for (const f of sources().filter((f) => !f.brouillon)) {
    const e = en.get(f.cle), mem = json(memoireDe(f.cle)), deja = connues(e, mem);
    if (e && !mem) { console.log(`! ${f.cle} : version anglaise non validée. Corrigez-la puis : valider ${f.cle}`); continue; }
    if (!e && !attente[`${f.cle}:slug`]) ajouter(f.cle, "slug", `Propose le slug anglais (minuscules et tirets) du titre : ${f.champs.title}`);
    for (const x of passages(f)) if (!deja.has(h(x.fr))) ajouter(f.cle, x.fr, x.id === "tech" ? "liste : garde les « | »" : "");
  }
  const valides = new Set(json(memoireDe("_donnees"), []));
  for (const d of donnees().liste) if (!d.en || (d.fichier !== "nomsTags" && !valides.has(h(d.fr)))) ajouter("_donnees", d.fr, d.fichier === "nomsTags" ? "nom de tag, en minuscules" : "");
  ecrireJson(path.join(TRAVAIL, "lot.json"), lot);
  if (!lot.length) { fs.rmSync(path.join(TRAVAIL, "a-coller.txt"), { force: true }); appliquer(""); return; }
  const glossaire = fs.existsSync(p("outils", "glossaire.txt")) ? texte(p("outils", "glossaire.txt")) : "";
  const consignes = texte(p("docs", "prompts", "prompt-traduction.md"));
  ecrire(path.join(TRAVAIL, "a-coller.txt"), `${consignes}\n## Glossaire\n\n${glossaire}\n## Passages\n\n` +
    lot.map((x) => `=== BLOC ${x.n} ===${x.note ? `\n(consigne : ${x.note})` : ""}\n${x.fr}\n=== FIN ${x.n} ===`).join("\n\n") + "\n");
  ecrire(path.join(TRAVAIL, "reponse.txt"), "");
  console.log(`Prêt : traductions/a-coller.txt (${lot.length} passages${reste ? `, ${reste} pour les lots suivants` : ""}).\nCollez-le dans Claude, mettez la réponse dans traductions/reponse.txt, puis lancez « appliquer ».`);
}

// ── Appliquer la réponse
function appliquer(reponse) {
  const lot = json(path.join(TRAVAIL, "lot.json"), []);
  const attente = json(path.join(TRAVAIL, "en-attente.json"), {});
  reponse ??= fs.existsSync(path.join(TRAVAIL, "reponse.txt")) ? texte(path.join(TRAVAIL, "reponse.txt")) : "";
  if (lot.length && reponse !== "") {
    const recus = new Map([...reponse.matchAll(/^=== BLOC (\d+) ===[ \t]*\n([\s\S]*?)\n=== FIN \1 ===[ \t]*$/gm)].map((m) => [Number(m[1]), m[2].replace(/^\(consigne :.*\)\n/, "")]));
    const liens = routes(Object.fromEntries(lot.filter((x) => x.fr === "slug").map((x) => [x.cle, (recus.get(x.n) || "").trim()])));
    for (const x of lot) {
      let t = recus.get(x.n);
      if (t === undefined) { console.log(`! passage ${x.n} absent de la réponse : il sera redemandé.`); continue; }
      if (x.fr === "slug") {
        t = t.trim();
        if (!/^[a-z0-9-]+$/.test(t) || cibles().some((e) => e.slug === t)) console.log(`! slug refusé pour ${x.cle} : « ${t} »`);
        else attente[`${x.cle}:slug`] = t;
        continue;
      }
      t = convertirLiens(t, liens);
      const pb = x.cle === "_donnees" ? (t.trim() ? [] : ["vide"]) : controler(x.fr, t);
      if (pb.length) console.log(`! passage ${x.n} (${x.cle}) refusé : ${pb.join(", ")}. Il sera redemandé.`);
      else attente[x.id] = t;
    }
    ecrireJson(path.join(TRAVAIL, "en-attente.json"), attente);
    ecrireJson(path.join(TRAVAIL, "lot.json"), []);
  }
  assembler(attente);
}

// Écrit les fichiers anglais dont tous les passages sont disponibles.
function assembler(attente) {
  const en = new Map(cibles().map((e) => [e.cle, e])), liens = routes();
  for (const f of sources().filter((f) => !f.brouillon)) {
    const e = en.get(f.cle), mem = json(memoireDe(f.cle));
    if (e && !mem) continue;
    const slug = e?.slug || attente[`${f.cle}:slug`];
    const deja = connues(e, mem);
    const traduit = (fr) => deja.get(h(fr)) ?? attente[`${f.cle}:${h(fr)}`];
    const tous = passages(f);
    if (!slug || tous.some((x) => traduit(x.fr) === undefined)) continue;
    const champs = {};
    for (const c of COPIES) if (f.champs[c] !== undefined) champs[c] = f.champs[c];
    for (const x of tous.filter((x) => CHAMPS.includes(x.id))) champs[x.id] = Array.isArray(f.champs[x.id]) ? traduit(x.fr).split("|").map((s) => s.trim()) : traduit(x.fr).trim();
    champs.translationKey = f.cle;
    for (const [c, v] of Object.entries(e?.champs || {})) if (!(c in champs) && ![...CHAMPS, ...COPIES, "sourceHash", "draft"].includes(c)) champs[c] = v;
    const corps = convertirLiens(decouper(f.corps).map(traduit).join("\n\n"), liens);
    const fichier = e?.fichier || path.join(CONTENU, "en", f.type, `${slug}.md`);
    const contenu = `---\n${yaml.dump(champs, { schema: yaml.JSON_SCHEMA, lineWidth: -1 })}---\n\n${corps}\n`;
    const avant = e ? texte(fichier) : "";
    const inchange = mem && JSON.stringify(mem) === JSON.stringify(empreintes(f)) && COPIES.every((c) => JSON.stringify(f.champs[c]) === JSON.stringify(e.champs[c]));
    if (!inchange) {
      if (contenu !== avant) ecrire(fichier, contenu);
      ecrireJson(memoireDe(f.cle), empreintes(f));
      console.log(`✓ ${f.cle} : ${rel(fichier)} mis à jour`);
    }
  }
  const { liste, racines } = donnees();
  const valides = new Set(json(memoireDe("_donnees"), [])), modifies = new Set();
  for (const d of liste) {
    const t = attente[`_donnees:${h(d.fr)}`];
    if (t === undefined) continue;
    d.poser(t.trim()); valides.add(h(d.fr)); modifies.add(d.fichier);
  }
  for (const nom of modifies) ecrireJson(path.join(DONNEES, `${nom}.json`), racines[nom]);
  if (modifies.size) { ecrireJson(memoireDe("_donnees"), [...valides].sort()); console.log(`✓ données mises à jour : ${[...modifies].join(", ")}`); }
  const e = etatTraductions();
  if (!problemes(e)) fs.rmSync(path.join(TRAVAIL, "en-attente.json"), { force: true });
  afficher(e);
}
const empreintes = (f) => ({ champs: Object.fromEntries(CHAMPS.filter((c) => valeur(f.champs[c])).map((c) => [c, h(valeur(f.champs[c]))])), blocs: decouper(f.corps).map(h) });

function valider(cle, silencieux) {
  const f = sources().find((x) => x.cle === cle), e = cibles().find((x) => x.cle === cle);
  if (!f || !e) return console.log(`! ${cle} : version française ou anglaise introuvable.`);
  const a = decouper(f.corps), b = decouper(e.corps);
  const pb = a.length !== b.length ? [`${b.length} passages en anglais pour ${a.length} en français`] : a.flatMap((x, i) => controler(x, b[i]).map((m) => `passage ${i + 1} : ${m}`));
  if (e.brouillon) pb.push("anglais en brouillon");
  if (pb.length) return console.log(`! ${cle} non validé :\n  ${pb.join("\n  ")}`);
  ecrireJson(memoireDe(cle), empreintes(f));
  if (!silencieux) console.log(`✓ ${cle} validé`);
}

function initialiser() {
  if (fs.existsSync(memoireDe("_donnees"))) return console.log("Déjà initialisé : rien à faire.");
  for (const f of sources()) if (cibles().some((e) => e.cle === f.cle)) valider(f.cle, true);
  ecrireJson(memoireDe("_donnees"), [...new Set(donnees().liste.filter((d) => d.en).map((d) => h(d.fr)))].sort());
  afficher(etatTraductions());
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [cmd = "statut", arg] = process.argv.slice(2);
  if (cmd === "statut" || cmd === "verifier") { const e = etatTraductions(); afficher(e); if (cmd === "verifier" && problemes(e)) process.exit(1); }
  else if (cmd === "preparer") preparer();
  else if (cmd === "appliquer") appliquer();
  else if (cmd === "valider" && arg) valider(arg);
  else if (cmd === "initialiser") initialiser();
  else { console.error("Commandes : statut, verifier, preparer, appliquer, valider <clé>, initialiser"); process.exit(1); }
}
