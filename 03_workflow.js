/* =====================================================================
 * 03_workflow.js — Workflow exécutable Claude Code  ·  v4.0
 * Orchestration de recherche multi-agents en 3 vagues + recoupement.
 * Dérivé de 01_blueprint.md (v4.0). En cas de divergence, le blueprint fait foi.
 *
 * Durcissements clés (garde-fous & formats stricts) :
 *   • GARDE-FOU D'EXPLORATION : jamais d'URL devinée/forgée, contenu PUBLIC uniquement,
 *     aucun contournement d'auth/paywall/captcha ; robots.txt indicatif.
 *   • Extraction limitée au BLOC PRINCIPAL (anti faux positifs carrousels/pubs).
 *   • FORMATS STRICTS : citation (extraction) et justification (vérif) OBLIGATOIRES.
 *   • IDs d'ORIGINE O1..On normalisés au Registre + CORRECTIF du comptage d'origines.
 *   • CONFIG EXTERNE config.json (plus besoin d'éditer ce .js) ; review-plan SÛR par défaut.
 * Idées inspirées d'Arbor : ① origines  ② profils  ③ tableau de bord
 *   ④ contrat + porte de confirmation  ⑥ relance enrichie + carnet  ⑦ ledger + reprise.
 *
 * ── ENVIRONNEMENT REQUIS (⚠️ ce fichier n'est PAS portable tel quel) ─
 * Il ne tourne QUE dans le runtime de WORKFLOW de Claude Code, via des primitives
 * NON STANDARD :
 *   • agent(), parallel(), phase(), log()  → fournis par le runtime de workflow ;
 *   • WebSearch, WebFetch                  → outils (chargés via ToolSearch) ;
 *   • Write                                → écriture disque, faite par les sous-agents.
 * Le script orchestrateur n'a PAS d'accès disque : config.json, carnet ET ledger sont
 * lus/écrits PAR DES SOUS-AGENTS. Hors de cet environnement, utilise plutôt le PROMPT
 * 02_prompt_orchestrateur.md (interface portable : 3 primitives + sortie JSON).
 *
 * ── COMMENT LANCER ──────────────────────────────────────────────────
 * 1) Édite config.json (question, sujet, slug, date, baseDir, profil, interaction,
 *    approved) — PLUS besoin d'éditer ce .js. Un sous-agent le lit au démarrage.
 * 2) Demande à Claude Code de lancer ce workflow.
 * Précédence des paramètres : args > config.json > bloc CONFIG interne (repli) > profil.
 * review-plan est SÛR par défaut (approved:false) : relance avec approved:true pour
 * franchir la porte de confirmation. `date` est OBLIGATOIRE (Date.now() indisponible).
 * ===================================================================== */

export const meta = {
  name: 'patte-griffue-research',
  description: 'Recherche web multi-agents : contrat, découverte, extraction (bloc principal + citation), recoupement par origines (IDs Oxx), vérification (justification obligatoire), relance enrichie, rapport sourcé + tableau de bord. Config externe, garde-fous d\'exploration.',
  whenToUse: 'Recherche documentaire approfondie, vérifiée, traçable, avec budget réglable, mémoire inter-runs et reprise automatique.',
  phases: [
    { title: 'Cadrage',      detail: 'Carnet + ledger, reformulation, 3-6 facettes, contrat, porte de confirmation' },
    { title: 'Découverte',   detail: '1 cartographe par facette → URL fiables (A/B/C)' },
    { title: 'Extraction',   detail: '1 extracteur par URL → faits atomiques cités + origine primaire' },
    { title: 'Registre',     detail: 'Agrégation des affirmations regroupées par origine' },
    { title: 'Vérification', detail: '1 vérificateur par source → recoupement par origines indépendantes' },
    { title: 'Relance',      detail: 'Vague de rattrapage ciblée (max 1) briefée par insights' },
    { title: 'Synthèse',     detail: 'Rapport final + tableau de bord, puis mise à jour du carnet' },
  ],
}

// ───────────────────────── PROFILS de budget (②) ─────────────────────────
const PROFILS = {
  smoke:    { facettesMax: 3, urlParFacette: 2, capDur: 6  }, // run de test rapide
  standard: { facettesMax: 5, urlParFacette: 4, capDur: 20 }, // run complet équilibré — DÉFAUT
  deep:     { facettesMax: 6, urlParFacette: 5, capDur: 28 }, // couverture maximale
}

// ───────────── CONFIG — REPLI / EXEMPLE (édite plutôt config.json) ─────────────
// Les paramètres de run vivent dans config.json (lu par un sous-agent au démarrage).
// Ce bloc ne sert plus que de REPLI/EXEMPLE et à indiquer où trouver config.json (configPath).
// Précédence : args > config.json > CONFIG (ci-dessous) > profil.
const CONFIG = {
  configPath:  "./config.json",  // copie config.example.json → config.json puis édite-le
  question:    "Par quels moyens sécuriser un MacBook ? Quelles sont les bonnes pratiques et réglages recommandés en 2026 pour protéger la machine et les données ?",
  sujet:       "Sécuriser un MacBook — bonnes pratiques 2026",
  slug:        "macbook-securite-2026",
  date:        "2026-06-19",
  baseDir:     ".",              // dossier courant ; ou un chemin absolu vers ton dossier de travail
  profil:      "standard",       // 'smoke' | 'standard' | 'deep'
  interaction: "review-plan",    // 'auto' | 'review-plan' (s'arrête après le contrat)
  approved:    false,            // SÛR par défaut : review-plan ne lance le fan-out qu'avec approved:true
}

// ── Résolution config : args > config.json > CONFIG (repli) > profil ──
// phase() est appelée tôt pour grouper l'appel de chargement de config sous « Cadrage ».
phase('Cadrage')
const ARGS = (typeof args === 'object' && args) ? args : {}
const FILE_CONFIG = await loadConfig(ARGS.configPath || CONFIG.configPath)  // lu par un sous-agent (pas d'accès disque direct)
const PROFIL_NAME = ARGS.profil || FILE_CONFIG.profil || CONFIG.profil || 'standard'
const PROFIL = PROFILS[PROFIL_NAME] || PROFILS.standard
const P = Object.assign({}, PROFIL, CONFIG, FILE_CONFIG, ARGS)

// ───────────────────────── Paramètres & chemins ─────────────────────────
const Q          = P.question || P.sujet || 'Question non fournie'
const SUJET      = P.sujet || Q
const SLUG       = P.slug  || 'recherche'
const DATE       = P.date  || 'run'
const BASE       = P.baseDir || '.'
const N_FACETTES = P.facettesMax  || 5
const N_URL      = P.urlParFacette || 4
const CAP_DUR    = P.capDur || 20
const INTERACTION = P.interaction || 'auto'
const APPROVED    = P.approved === true

const RUN   = `${BASE}/Recherches/${SLUG}_${DATE}`
const D_DEC = `${RUN}/01_decouverte`
const D_EXT = `${RUN}/02_extraction`
const D_VER = `${RUN}/03_verification`
const STATE = `${RUN}/_state.json`
const CARNET = `${BASE}/sources_connues.md`

// ───────────────────────── Utilitaires (JS pur) ─────────────────────────
function slugify(s) {
  return String(s).toLowerCase()
    .replace(/[àáâãä]/g, 'a').replace(/[èéêë]/g, 'e').replace(/[ìíîï]/g, 'i')
    .replace(/[òóôõö]/g, 'o').replace(/[ùúûü]/g, 'u').replace(/[ç]/g, 'c')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'source'
}
function pad2(n) { return n < 10 ? `0${n}` : `${n}` }
const RELIA_RANK = { A: 3, B: 2, C: 1 }

// 🔁 Throttle anti rate-limit (correctif 24/06) : exécute les thunks par LOTS séquentiels de
// `size` au lieu de tout lancer d'un coup. Le fan-out de VÉRIFICATION (~14 agents lourds
// simultanés : WebFetch + WebSearch + long raisonnement) saturait le serveur (« Server is
// temporarily limiting requests ») → 0 fichier de vérif écrit (runs du 24/06). La réhydratation
// (agents légers) reste en parallel() plein : elle passait déjà sans souci.
async function inBatches(items, makeThunk, size) {
  const out = []
  for (let i = 0; i < items.length; i += size) {
    const res = await parallel(items.slice(i, i + size).map(makeThunk))
    out.push(...res)
  }
  return out
}

// Métriques du run (③) — fonction pure réutilisée avant et après la relance.
// originMap (F) = carte normalisée des origines produite au Registre : { originId, label, sources[] }.
function computeMetrics(verifs, okExtractions, facettes, originMap) {
  const allVerdicts = verifs.flatMap((v) => v.verdicts || [])
  const by = (s) => allVerdicts.filter((v) => v.status === s).length
  const total = allVerdicts.length
  const couvertureFacette = {}
  for (const e of okExtractions) couvertureFacette[e._meta.facet] = (couvertureFacette[e._meta.facet] || 0) + 1
  const facettesFaibles = facettes.map((f) => f.name).filter((n) => (couvertureFacette[n] || 0) < 2)
  // ① Comptage d'origines INDÉPENDANTES : on s'appuie sur la carte normalisée du Registre
  // (IDs Oxx), PAS sur des chaînes libres — sinon « Apple », « Apple Inc. », « Apple Support »…
  // seraient comptées comme 3 origines (ancien bug du comptage d'origines). Repli : dédup textuelle.
  const nbOrigines = (originMap && originMap.length)
    ? new Set(originMap.map((o) => (o.originId || o.label || '').trim().toLowerCase()).filter(Boolean)).size
    : new Set(okExtractions.map((e) => (e.origin || '').trim().toLowerCase()).filter(Boolean)).size
  return {
    total,
    nbConfirmes: by('Confirmé'),
    nbCorrobores: by('Corroboré (externe)'),
    nbContredits: by('Contredit'),
    nbOrphelins: by('Orphelin'),
    nbImprecis: by('Imprécis'),
    tauxOrphelins: total ? by('Orphelin') / total : 0,
    couvertureFacette,
    facettesFaibles,
    nbOrigines,
  }
}

// ───────────────────────── Helpers ÉTAT (⑦) & CARNET (⑥) via sous-agents ─────────────────────────
// Config externe : un sous-agent lit config.json (le script n'a pas d'accès disque).
async function loadConfig(path) {
  if (!path) return {}
  const r = await agent(
    `Lis le fichier "${path}" s'il existe. S'il existe, retourne EXACTEMENT son contenu JSON brut
(sans aucun texte autour, sans clôture markdown). S'il n'existe pas, retourne exactement : {"missing":true}`,
    { label: 'config:load', phase: 'Cadrage' },
  )
  if (!r) return {}
  try {
    const txt = String(r).trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim()
    const obj = JSON.parse(txt)
    return (obj && typeof obj === 'object' && !obj.missing) ? obj : {}
  } catch (e) { return {} }
}
async function loadState() {
  const r = await agent(
    `Lis le fichier "${STATE}" s'il existe. S'il existe, retourne EXACTEMENT son contenu JSON brut
(sans aucun texte autour, sans clôture markdown). S'il n'existe pas, retourne exactement : {"missing":true}`,
    { label: 'state:load', phase: 'Cadrage' },
  )
  if (!r) return null
  try {
    const txt = String(r).trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim()
    const obj = JSON.parse(txt)
    return (obj && !obj.missing) ? obj : null
  } catch (e) { return null }
}
async function saveState(state, phaseName) {
  // Ledger ALLÉGÉ : on ne sérialise QUE le strict nécessaire à la reprise. Les gros tableaux
  // (extractions / verifs) restent en mémoire pendant le run et sont réhydratés depuis les .md
  // à la reprise. (Évite de demander à un sous-agent de recracher ~200 Ko de JSON verbatim — la
  // cause du blocage observé le 19/06 au checkpoint « Vérification ».)
  const slim = {
    version: state.version, question: state.question, profil: state.profil,
    phasesDone: state.phasesDone, facettes: state.facettes, retenues: state.retenues,
    originMap: state.originMap, metrics: state.metrics, besoinRelance: state.besoinRelance,
  }
  await agent(
    `Écris EXACTEMENT le contenu suivant dans le fichier "${STATE}" (outil Write), tel quel,
sans rien ajouter ni commenter :\n\n${JSON.stringify(slim, null, 2)}`,
    { label: 'state:save', phase: phaseName || 'Cadrage' },
  )
}

// Réhydratation depuis le disque (⑦) : 1 sous-agent par fichier (charge utile faible et fiable),
// au lieu de stocker les gros tableaux dans le ledger. Utilisé uniquement à la reprise.
async function rehydrateExtractions(retenues) {
  const bySid = {}
  for (const s of retenues) bySid[s.sourceId] = s
  const raw = (await parallel(retenues.map((s) => () =>
    agent(
      `Lis le fichier "${D_EXT}/${s.sourceId}_${s.slug}.md" et reconstruis sa structure :
{ sourceId:"${s.sourceId}", url, origin, originId, status, claims:[{id,text,quote}] }.
Si le fichier n'existe pas, retourne { sourceId:"${s.sourceId}", status:"INACCESSIBLE", origin:"indéterminée", claims:[] }.`,
      { label: `rehydrate-extract:${s.sourceId}`, phase: 'Extraction', schema: EXTRACTION_SCHEMA },
    ),
  ))).filter(Boolean)
  return raw.map((r) => ({ ...r, _meta: bySid[r.sourceId] })).filter((e) => e._meta)
}
async function rehydrateVerifs(retenues) {
  return (await parallel(retenues.map((s) => () =>
    agent(
      `Lis le fichier "${D_VER}/${s.sourceId}_${s.slug}.md" et reconstruis sa structure à partir de
son tableau : { sourceId:"${s.sourceId}", overall, verdicts:[{claimId,status,confidence,quote,justification,origins,concordant,conflicting,external}] }.
Si le fichier n'existe pas, retourne { sourceId:"${s.sourceId}", overall:"MISSING", verdicts:[] }.`,
      { label: `rehydrate-verif:${s.sourceId}`, phase: 'Vérification', schema: VERIFICATION_SCHEMA },
    ),
  ))).filter(Boolean)
}
async function readCarnet() {
  const r = await agent(
    `Lis le fichier "${CARNET}" s'il existe et retourne son contenu texte tel quel.
S'il n'existe pas, retourne exactement : (carnet absent)`,
    { label: 'carnet:read', phase: 'Cadrage' },
  )
  const t = r ? String(r).trim() : ''
  return (!t || /\(carnet absent\)/i.test(t)) ? '' : t
}
async function appendCarnet(inaccessibles) {
  await agent(
    `Tu mets à jour le CARNET inter-runs "${CARNET}" (mémoire partagée entre toutes les recherches).
1) Lis son contenu actuel s'il existe (sinon considère-le vide ; commence alors par l'en-tête
   "# Carnet de sources connues").
2) Prépare une NOUVELLE SECTION datée "## ${DATE} — ${SUJET}" au GABARIT STRICT suivant
   (sous-tables FIXES, jamais de prose en vrac ; mets "—" si une sous-table est vide) :

### Origines & syndications
| ID origine | Émetteur | Domaines/URL associés | Indépendance | Note |
(déduis-les de la cartographie du registre "${RUN}/02b_registre.md" : qui se recopie, qui est auto-déclaratif)

### Sources A/B fiables (réutilisables)
| Source | Origine | Fiabilité | Bon pour |

### Paywalls / inaccessibles rencontrés
| URL | Type d'accès | Note |
(URL connues de ce run : ${inaccessibles && inaccessibles.length ? inaccessibles.join(' , ') : 'aucune'})

### Pièges & erreurs factuelles confirmées (à ne pas re-propager)
- <énoncé faux> → <correction + comment tranché>   (déduis-les des vérifications "${D_VER}/")

### Ne pas confondre
- <objet A> vs <objet B> — <distinction>

3) ÉCRIS (outil Write) "${CARNET}" = CONTENU ACTUEL **suivi** de cette nouvelle section
   (APPEND : n'efface RIEN).
Retourne un court résumé de ce que tu as ajouté.`,
    { label: 'carnet:append', phase: 'Synthèse' },
  )
}

// ───────────────────────── Schémas de sortie ─────────────────────────
const FACETS_SCHEMA = {
  type: 'object', required: ['reformulation', 'facets'],
  properties: {
    reformulation: { type: 'string' },
    outOfScope: { type: 'string' },
    themesCouverts: { type: 'array', items: { type: 'object',
      properties: { theme: { type: 'string' }, facette: { type: 'string' } } } },
    facets: { type: 'array', items: { type: 'object', required: ['name', 'angle'],
      properties: { name: { type: 'string' }, angle: { type: 'string' },
        queries: { type: 'array', items: { type: 'string' } } } } },
  },
}
const DISCOVERY_SCHEMA = {
  type: 'object', required: ['facet', 'urls'],
  properties: {
    facet: { type: 'string' },
    urls: { type: 'array', items: { type: 'object', required: ['url', 'reliability'],
      properties: { url: { type: 'string' }, title: { type: 'string' }, type: { type: 'string' },
        reliability: { type: 'string', enum: ['A', 'B', 'C'] }, why: { type: 'string' } } } },
  },
}
const EXTRACTION_SCHEMA = {
  type: 'object', required: ['sourceId', 'status', 'origin', 'claims'],
  properties: {
    sourceId: { type: 'string' }, url: { type: 'string' },
    origin: { type: 'string' },                 // ① origine primaire du contenu
    originId: { type: 'string' },               // ① ID provisoire (consolidé au Registre)
    status: { type: 'string', enum: ['OK', 'INACCESSIBLE'] },
    // E (format strict) : 'quote' OBLIGATOIRE — un fait sans citation verbatim n'est pas retenu.
    claims: { type: 'array', items: { type: 'object', required: ['id', 'text', 'quote'],
      properties: { id: { type: 'string' }, text: { type: 'string' }, quote: { type: 'string' } } } },
  },
}
const VERIFICATION_SCHEMA = {
  type: 'object', required: ['sourceId', 'verdicts'],
  properties: {
    sourceId: { type: 'string' }, overall: { type: 'string' },
    // E (format strict) : 'justification' OBLIGATOIRE pour chaque verdict.
    verdicts: { type: 'array', items: { type: 'object', required: ['claimId', 'status', 'justification'],
      properties: { claimId: { type: 'string' },
        status: { type: 'string', enum: ['Confirmé', 'Corroboré (externe)', 'Contredit', 'Orphelin', 'Imprécis'] },
        confidence: { type: 'string' },
        quote: { type: 'string' },                                 // citation d'appui
        justification: { type: 'string' },                         // pourquoi ce statut (obligatoire)
        origins: { type: 'array', items: { type: 'string' } },     // ① origines (IDs Oxx) concordantes
        concordant: { type: 'array', items: { type: 'string' } },  // Snn concordants
        conflicting: { type: 'array', items: { type: 'string' } },
        external: { type: 'array', items: { type: 'string' } } } } }, // corroboration hors corpus
  },
}
// F : carte des origines normalisée, produite au Registre — pilote le comptage d'origines.
const ORIGIN_MAP_SCHEMA = {
  type: 'object', required: ['origins'],
  properties: {
    origins: { type: 'array', items: { type: 'object', required: ['originId', 'label'],
      properties: { originId: { type: 'string' },                  // O1, O2…
        label: { type: 'string' },                                 // émetteur réel
        sources: { type: 'array', items: { type: 'string' } } } } }, // Snn rattachés
  },
}

// ════════════════════════ INITIALISATION : LEDGER (⑦) + CARNET (⑥) ════════════════════════
// (phase « Cadrage » déjà ouverte plus haut, avant le chargement de config.json)
log(`Recherche : « ${Q} »  ·  profil : ${PROFIL_NAME} (${N_FACETTES} facettes · ${N_URL} URL · cap ${CAP_DUR})  ·  mode : ${INTERACTION}`)

const loaded = await loadState()
const resumed = !!loaded
let state = loaded || {
  version: '3.0', question: Q, profil: PROFIL_NAME,
  phasesDone: {}, facettes: null, retenues: null, extractions: null, verifs: null,
  originMap: null, metrics: null,
}
if (!state.phasesDone) state.phasesDone = {}
if (resumed) log('Ledger trouvé → reprise possible (auto-skip / réhydratation des vagues terminées).')
if (state.phasesDone.cadrage) log('Reprise : cadrage déjà fait → on saute.')

const carnet = await readCarnet()
log(carnet ? 'Carnet inter-runs chargé (sources connues prises en compte).' : 'Pas de carnet inter-runs (1er run sur cette base).')

// ════════════════════════ PHASE 0 — CADRAGE & CONTRAT (④) ════════════════════════
let facettes = state.facettes
if (!facettes) {
  const plan = await agent(
    `Tu es l'orchestrateur d'une recherche documentaire. Question : « ${Q} ».
Reformule-la précisément, puis décompose le sujet en 3 à ${N_FACETTES} FACETTES
orthogonales (angles complémentaires, non redondants). Pour chaque facette :
un intitulé, l'angle couvert, et 2-3 requêtes de recherche.
RÈGLE « AUCUN THÈME SACRIFIÉ » : chaque thème explicitement cité dans la question
doit être couvert par au moins une facette — n'en abandonne aucun (si la question a
plus de thèmes que ${N_FACETTES}, regroupe-les plutôt que d'en sacrifier).

Écris ensuite "${RUN}/00_plan.md" (outil Write) avec :
- la question initiale, la reformulation, la langue de sortie (français),
- le profil de budget : ${PROFIL_NAME} (${N_FACETTES} facettes · ${N_URL} URL/facette · cap ${CAP_DUR}),
- un CONTRAT DE RECHERCHE : une table « Thème explicite de la question -> Facette couvrante »
  (preuve qu'aucun thème n'est sacrifié), le budget estimé (~${N_FACETTES} cartographes puis
  <= ${CAP_DUR} extracteurs + autant de vérificateurs), les critères de réussite, le hors-périmètre,
- la liste des facettes,
- un MANIFESTE vide (table | ID | URL | Origine | Facette | Fiabilité | Statut extraction | Statut vérif |).
Retourne la structure demandée (reformulation, themesCouverts, outOfScope, facets).`,
    { label: 'cadrage', phase: 'Cadrage', schema: FACETS_SCHEMA },
  )
  facettes = (plan && plan.facets ? plan.facets : []).slice(0, N_FACETTES)
  state.facettes = facettes
  state.phasesDone.cadrage = true
  await saveState(state, 'Cadrage')
}
log(`${facettes.length} facettes définies`)

// ── Porte de confirmation (④) : on s'arrête AVANT le fan-out si review-plan non approuvé ──
if (INTERACTION === 'review-plan' && !APPROVED && !state.phasesDone.decouverte) {
  log('🔔 Mode review-plan : contrat écrit dans 00_plan.md. Relance le workflow avec approved:true (ou args {approved:true}) pour lancer le fan-out.')
  return { run: RUN, status: 'awaiting_approval', plan: `${RUN}/00_plan.md`, facettes: facettes.length, profil: PROFIL_NAME }
}

// ════════════════════════ PHASE 1 — DÉCOUVERTE ════════════════════════
let retenues = state.retenues
if (!retenues) {
  phase('Découverte')
  const carnetHint = carnet
    ? `Tiens compte de ces enseignements du carnet (paywalls, syndications, fiabilité connue) :\n${carnet.slice(0, 1500)}`
    : 'Aucun enseignement de carnet disponible.'
  const decouvertes = (await parallel(facettes.map((f) => () =>
    agent(
      `Tu es CARTOGRAPHE pour la facette « ${f.name} » (angle : ${f.angle}).
Requêtes suggérées : ${(f.queries || []).join(' | ') || '(à toi de les formuler)'}.
Effectue des recherches web (WebSearch). Évalue la FIABILITÉ de chaque source :
A = primaire/institutionnelle/experte, B = secondaire sérieuse, C = à prendre
avec prudence. Retiens les URL pertinentes ET fiables (qualité > quantité, vise
4 à 6 candidates), en PRIVILÉGIANT des ORIGINES variées (évite plusieurs sites qui
recopient la même source). N'extrais PAS le contenu détaillé.
GARDE-FOU D'EXPLORATION : ne retiens QUE des URL PUBLIQUES issues de la recherche.
Ne DEVINE/ne forge JAMAIS d'URL, n'énumère aucun chemin, n'accède pas à des pages
derrière login/paywall ni à des espaces non publics (admin/interne). robots.txt = indicatif.
${carnetHint}
Écris "${D_DEC}/${slugify(f.name)}.md" (outil Write) avec un tableau
| # | Titre | URL | Type | Fiabilité | Pourquoi | Date |.
Retourne { facet, urls:[{url,title,type,reliability,why}] }.`,
      { label: `carto:${slugify(f.name)}`, phase: 'Découverte', schema: DISCOVERY_SCHEMA },
    ),
  ))).filter(Boolean)

  // ── Consolidation 1→2 : dédoublonnage + quota/facette + cap dur + ids Snn ──
  const seen = new Set()
  const parFacette = {}
  for (const d of decouvertes) {
    const list = (d.urls || []).slice().sort((a, b) =>
      (RELIA_RANK[b.reliability] || 0) - (RELIA_RANK[a.reliability] || 0))
    parFacette[d.facet] = []
    for (const u of list) {
      const key = (u.url || '').replace(/\/+$/, '').toLowerCase()
      if (!key || seen.has(key)) continue             // dédoublonnage global
      if (parFacette[d.facet].length >= N_URL) break  // quota par facette
      seen.add(key)
      parFacette[d.facet].push({ ...u, facet: d.facet })
    }
  }
  retenues = Object.values(parFacette).flat()
    .sort((a, b) => (RELIA_RANK[b.reliability] || 0) - (RELIA_RANK[a.reliability] || 0))
    .slice(0, CAP_DUR)                                  // cap dur global
  retenues = retenues.map((u, i) => ({ ...u, sourceId: `S${pad2(i + 1)}`, slug: slugify(u.title || u.url) }))
  log(`${retenues.length} URL retenues après dédoublonnage/quota/cap (sur ${decouvertes.flatMap(d => d.urls || []).length} trouvées)`)

  if (retenues.length === 0) {
    log('Aucune URL exploitable — arrêt.')
    return { error: 'no_sources', run: RUN }
  }
  state.retenues = retenues
  state.phasesDone.decouverte = true
  await saveState(state, 'Découverte')
} else {
  log(`Reprise : ${retenues.length} URL retenues rechargées depuis le ledger.`)
}

// ════════════════════════ PHASE 2 — EXTRACTION (origine primaire ①) ════════════════════════
let extractions = (state.extractions && state.extractions.length) ? state.extractions : null
if (!extractions && state.phasesDone.extraction) {
  log('Reprise : réhydratation des extractions depuis le disque…')
  extractions = await rehydrateExtractions(retenues)
}
if (!extractions) {
  phase('Extraction')
  extractions = (await parallel(retenues.map((s) => () =>
    agent(
      `Tu es EXTRACTEUR pour la source ${s.sourceId} — URL : ${s.url}
(facette « ${s.facet} », fiabilité ${s.reliability}).
Récupère le contenu (WebFetch). N'EXPLOITE QUE LE BLOC PRINCIPAL de la page (corps de
l'article/document) : IGNORE carrousels, encarts « à lire aussi / recommandés », publicités,
commentaires, navigation et widgets latéraux (faux positifs fréquents sur pages éditeur).
Extrais UNIQUEMENT les faits pertinents pour la question « ${Q} », le plus ATOMIQUES
possible. FORMAT STRICT : chaque fait porte une CITATION verbatim OBLIGATOIRE tirée du bloc
principal — un fait sans citation n'est PAS retenu. Numérote-les ${s.sourceId}-01, ${s.sourceId}-02, …
IDENTIFIE l'ORIGINE PRIMAIRE (qui a réellement produit le contenu : agence, auteur d'étude,
constructeur… — pas forcément le site qui republie ; indices : crédit/dateline, signature,
« selon X », lien canonique). Si indéterminable, origin="indéterminée". Mets aussi un originId
provisoire (ex. "O1") — il sera consolidé au Registre.
Écris "${D_EXT}/${s.sourceId}_${s.slug}.md" (outil Write) : URL, ORIGINE primaire, originId,
date de consultation, zone lue (bloc principal), fiabilité héritée (${s.reliability}), statut,
facette, liste des faits (id + énoncé + CITATION), note sur le biais perçu et tout signe de reprise/syndication.
GARDE-FOU : si l'accès exige login/paiement/captcha ⇒ statut = INACCESSIBLE ; ne CONTOURNE RIEN,
n'invente RIEN. Tu ne juges PAS la véracité.
Retourne { sourceId, url, origin, originId, status, claims:[{id,text,quote}] }.`,
      { label: `extract:${s.sourceId}`, phase: 'Extraction', schema: EXTRACTION_SCHEMA },
    ).then((r) => (r ? { ...r, _meta: s } : null)),
  ))).filter(Boolean)
  state.extractions = extractions
  state.phasesDone.extraction = true
  await saveState(state, 'Extraction')
}

const okExtractions = extractions.filter((e) => e.status === 'OK' && (e.claims || []).length)
log(`${okExtractions.length}/${extractions.length} sources extraites avec succès`)

// ════════════════════════ ÉTAPE 2.5 — REGISTRE DE FAITS (par origine ①) ════════════════════════
let originMap = state.originMap || null
if (!state.phasesDone.registre) {
  phase('Registre')
  const corpusClaims = okExtractions.map((e) =>
    `### ${e.sourceId} — origine : ${e.origin || 'indéterminée'} (origId provisoire ${e.originId || '?'}, ${e._meta.facet}, fiab. ${e._meta.reliability}) — ${e._meta.url}\n` +
    (e.claims || []).map((c) => `- ${c.id} : ${c.text}`).join('\n'),
  ).join('\n\n')

  const reg = await agent(
    `Tu es ARCHIVISTE. Voici toutes les affirmations extraites, étiquetées par source ET par origine :

${corpusClaims}

Construis un REGISTRE DE FAITS et écris-le dans "${RUN}/02b_registre.md" (outil Write).
1) D'ABORD, une "Cartographie des origines" : NORMALISE les origines en IDs O1..On —
   MÊME émetteur réel ⇒ MÊME Oxx, quel que soit le nombre d'URL (toutes les pages d'un même
   éditeur = un seul Oxx). Écris une table | ID origine | Émetteur réel | Sources (Snn) | Nb URL | Indépendance |.
2) PUIS regroupe par THÈME (T01, T02, …) les affirmations portant sur le MÊME fait. Pour chaque
   affirmation, distingue : les ORIGINES INDÉPENDANTES qui l'appuient (étiquette par Oxx), les REPRISES
   d'une MÊME origine (= une seule confirmation : SIGNALE la syndication), celles qui la contredisent,
   et les orphelines (une seule origine).
⚠️ Compte les ORIGINES distinctes (Oxx), pas le nombre d'URL. Ce fichier est le pivot du recoupement.
Retourne la carte des origines : { origins:[{originId,label,sources:[Snn…]}] }.`,
    { label: 'registre', phase: 'Registre', schema: ORIGIN_MAP_SCHEMA },
  )
  originMap = (reg && reg.origins && reg.origins.length) ? reg.origins : null
  state.originMap = originMap
  state.phasesDone.registre = true
  await saveState(state, 'Registre')
  log(`Registre de faits écrit (02b_registre.md)${originMap ? ` — ${originMap.length} origines distinctes` : ''}`)
} else {
  originMap = state.originMap || null
  log('Reprise : registre déjà écrit → on saute.')
}

// ════════════════════════ PHASE 3 — VÉRIFICATION (origines indépendantes ①) ════════════════════════
const verifAlreadyDone = !!state.phasesDone.verification
let verifs = (state.verifs && state.verifs.length) ? state.verifs : null
// 1) Reprise normale : phase déjà marquée faite → réhydrate du disque.
if (!verifs && verifAlreadyDone) {
  log('Reprise : réhydratation des vérifications depuis le disque…')
  verifs = await rehydrateVerifs(retenues)
}
// 2) Récupération : run interrompu AVANT le checkpoint, mais les fichiers existent peut-être déjà.
if (!verifs && resumed) {
  const disk = await rehydrateVerifs(retenues)
  const ok = disk.filter((v) => v.overall !== 'MISSING' && (v.verdicts || []).length)
  if (okExtractions.length > 0 && ok.length >= okExtractions.length) {
    verifs = ok
    log(`Récupération : ${ok.length} vérifications réhydratées depuis le disque (aucune relecture web).`)
  }
}
// 3) Sinon : vérification fraîche.
if (!verifs) {
  phase('Vérification')
  verifs = (await inBatches(okExtractions, (e) => () =>
    agent(
      `Tu es VÉRIFICATEUR de la source ${e.sourceId} (origine : ${e.origin || 'indéterminée'}, ${e.originId || 'O?'}).
Lis "${D_EXT}/${e._meta.sourceId}_${e._meta.slug}.md" ET le registre commun
"${RUN}/02b_registre.md" (utilise sa CARTOGRAPHIE DES ORIGINES : compte les Oxx, pas les URL).
Pour CHAQUE affirmation : combien d'AUTRES ORIGINES (Oxx) la confirment ? la contredisent ?
Si un chiffre/une citation est douteux, fais une recherche ciblée (web PUBLIC uniquement :
aucune URL devinée, aucun contournement de paywall/login). Puis, pour toute affirmation à
ORIGINE UNIQUE dans le corpus, cherche une CORROBORATION EXTERNE indépendante.
Statue ainsi :
 - Confirmé : >=2 ORIGINES indépendantes du corpus concordent (idéalement dont >=1 A/B).
 - Corroboré (externe) : 1 seule origine du corpus, MAIS >=1 source externe
   indépendante la confirme (liste-les dans le champ "external").
 - Orphelin : 1 seule origine, AUCUNE corroboration externe trouvée.
 - Contredit : origines en conflit. / Imprécis : trop vague ou non vérifiable.
FORMAT STRICT : pour CHAQUE verdict, fournis OBLIGATOIREMENT le statut, les origines (Oxx),
une CITATION d'appui, le niveau de confiance (Élevée/Probable/Incertaine/Contestée) ET une
JUSTIFICATION (pourquoi ce statut). Pas de justification ⇒ verdict non valable.
IMPORTANT : NE MODIFIE PAS le fichier d'origine. CRÉE un NOUVEAU fichier
"${D_VER}/${e._meta.sourceId}_${e._meta.slug}.md" — tableau
| Affirmation | Statut | Origines (Oxx) | Citation | Sources externes | Conflit | Confiance | Justification |
— + une synthèse de la fiabilité globale de la source après recoupement.
Retourne { sourceId, overall, verdicts:[{claimId,status,confidence,quote,justification,origins,concordant,conflicting,external}] }.`,
      { label: `verif:${e.sourceId}`, phase: 'Vérification', schema: VERIFICATION_SCHEMA },
    ), 4)).filter(Boolean)
}
if (!verifAlreadyDone) {
  state.verifs = verifs
  state.phasesDone.verification = true
  await saveState(state, 'Vérification')
}

// ── Métriques (③) ──
let metrics = computeMetrics(verifs, okExtractions, facettes, originMap)
log(`Bilan : ${metrics.nbConfirmes} confirmés, ${metrics.nbCorrobores} corroborés (externe), ${metrics.nbContredits} contradictions, ${metrics.nbOrphelins} orphelins (${Math.round(metrics.tauxOrphelins * 100)} %), ${metrics.facettesFaibles.length} facette(s) sous-couverte(s)`)

// ════════════════════════ RELANCE CIBLÉE (max 1) — déclencheur + insights ⑥════════════════════════
let besoinRelance = metrics.facettesFaibles.length > 0 || metrics.nbContredits > 0 || metrics.tauxOrphelins > 0.5
if (!state.phasesDone.relance) {
  if (besoinRelance) {
    phase('Relance')
    // ── Insights distillés (⑥) : on brieffe la relance, pas seulement le nom de la cible ──
    const allVerdicts = verifs.flatMap((v) => v.verdicts || [])
    const contradictionsDetail = allVerdicts.filter((v) => v.status === 'Contredit')
      .map((v) => `${v.claimId} (conflit: ${(v.conflicting || []).join('/') || '?'})`).slice(0, 10)
    const orphelinsDetail = allVerdicts.filter((v) => v.status === 'Orphelin')
      .map((v) => v.claimId).slice(0, 15)
    const insights = [
      metrics.facettesFaibles.length ? `Facettes sous-couvertes (< 2 sources) : ${metrics.facettesFaibles.join(', ')}` : '',
      contradictionsDetail.length ? `Contradictions à trancher : ${contradictionsDetail.join(' ; ')}` : '',
      orphelinsDetail.length ? `Orphelins clés à corroborer : ${orphelinsDetail.join(', ')}` : '',
    ].filter(Boolean).join('\n')

    const cibles = metrics.facettesFaibles.length ? metrics.facettesFaibles
      : metrics.nbContredits > 0 ? ['contradictions majeures à trancher']
        : ['affirmations restées orphelines à corroborer']
    log(`Relance ciblée sur : ${cibles.join(', ')}`)
    const rattrapage = (await parallel(cibles.map((cible, i) => () =>
      agent(
        `Tu es agent de RATTRAPAGE (relance unique). Cible : « ${cible} » pour la
question « ${Q} ».
INSIGHTS du run (utilise-les pour viser juste) :
${insights || '(aucun détail particulier)'}
Trouve 1 à 2 sources fiables SUPPLÉMENTAIRES et d'ORIGINE INDÉPENDANTE (WebSearch, web PUBLIC
uniquement : aucune URL devinée, aucun contournement de paywall/login ; bloc principal uniquement).
Extrais leurs faits (CITATION obligatoire) et confronte-les au registre "${RUN}/02b_registre.md"
pour TRANCHER les contradictions OU CORROBORER les affirmations restées orphelines.
Écris "${D_VER}/R${pad2(i + 1)}_${slugify(cible)}-r2.md" (outil Write) au format vérification STRICT
(avec JUSTIFICATION par verdict).
Retourne { sourceId, overall, verdicts:[{claimId,status,confidence,quote,justification,origins,concordant,conflicting,external}] }.`,
        { label: `relance:${slugify(cible)}`, phase: 'Relance', schema: VERIFICATION_SCHEMA },
      ),
    ))).filter(Boolean)
    verifs.push(...rattrapage)
    metrics = computeMetrics(verifs, okExtractions, facettes, originMap) // recalcule après apports
    log(`Relance terminée (+${rattrapage.length} apports) — orphelins désormais : ${metrics.nbOrphelins} (${Math.round(metrics.tauxOrphelins * 100)} %)`)
  } else {
    log('Pas de relance nécessaire.')
  }
  state.verifs = verifs
  state.metrics = metrics
  state.besoinRelance = besoinRelance
  state.phasesDone.relance = true
  await saveState(state, 'Relance')
} else {
  log('Reprise : relance déjà traitée → on saute.')
  metrics = state.metrics || metrics
  if (state.besoinRelance != null) besoinRelance = state.besoinRelance
}

// ════════════════════════ SYNTHÈSE FINALE + TABLEAU DE BORD (③) ════════════════════════
phase('Synthèse')
if (state.phasesDone.synthese) {
  log('Reprise : synthèse déjà faite → rien à refaire.')
  return {
    run: RUN, rapport: `${RUN}/04_rapport_final.md`, status: 'already_done',
    profil: PROFIL_NAME, sources: retenues.length, extractions_ok: okExtractions.length,
    confirmes: metrics.nbConfirmes, corrobores_externe: metrics.nbCorrobores,
    orphelins: metrics.nbOrphelins, contradictions: metrics.nbContredits,
  }
}
const couvText = facettes.map((f) => {
  const c = metrics.couvertureFacette[f.name] || 0
  return `${f.name}: ${c >= 2 ? '✓✓' : c === 1 ? '✓' : '⚠️'}`
}).join(' · ')
const metricsText =
  `- Sources exploitées : ${okExtractions.length}/${extractions.length} · origines indépendantes : ${metrics.nbOrigines}\n` +
  `- Affirmations : ${metrics.nbConfirmes} Confirmé · ${metrics.nbCorrobores} Corroboré (externe) · ${metrics.nbOrphelins} Orphelin · ${metrics.nbContredits} Contredit\n` +
  `- Taux d'orphelins : ${Math.round(metrics.tauxOrphelins * 100)} %\n` +
  `- Couverture par facette : ${couvText}\n` +
  `- Relance ciblée : ${besoinRelance ? 'oui' : 'non'}`

const verifIndex = verifs.map((v) =>
  `- ${v.sourceId} — global : ${v.overall || '?'} — ` +
  `${(v.verdicts || []).filter((x) => x.status === 'Confirmé').length} confirmés, ` +
  `${(v.verdicts || []).filter((x) => x.status === 'Corroboré (externe)').length} corroborés, ` +
  `${(v.verdicts || []).filter((x) => x.status === 'Contredit').length} contredits, ` +
  `${(v.verdicts || []).filter((x) => x.status === 'Orphelin').length} orphelins`,
).join('\n')

const rapport = await agent(
  `Tu es le RÉDACTEUR. Rédige le rapport final de la recherche « ${Q} ».
RÈGLE ABSOLUE : n'utilise QUE des informations présentes dans les fichiers de
vérification du dossier "${D_VER}/" (lis-les). Pas de source = pas d'affirmation.

Index des vérifications disponibles :
${verifIndex}

Écris "${RUN}/04_rapport_final.md" (outil Write) avec cette structure EXACTE :
  # ${SUJET}
  ## 📊 Tableau de bord du run
${metricsText}
  ## ⭐ Résumé exécutif            (puces, chacune avec son niveau de confiance)
  ## Réponse détaillée par facette  (chaque affirmation porte [Snn] (Oxx origine) + confiance)
  ## ⚠️ Désaccords entre sources    (contradictions non tranchées, qui dit quoi)
  ## 🕳️ Limites & zones d'ombre     (facettes faibles, orphelins importants, inaccessibles)
  ## 📚 Bibliographie               (table ID | source | origine (Oxx) | URL | fiabilité | date)

BARRE DE PROMOTION : ne fais monter au « Résumé exécutif » QUE des affirmations
Confirmé (>=2 origines indépendantes, idéalement dont >=1 A/B) OU Corroboré (externe)
solides. Hiérarchise du plus solide (Confirmé, puis Corroboré (externe)) au plus
incertain (Orphelin/Contesté). Pour les « Corroboré (externe) », cite les sources
externes qui les appuient (champ "external" des vérifications).
Reprends le bloc « Tableau de bord du run » tel que fourni ci-dessus.
Retourne le résumé exécutif (texte) que je présenterai à l'utilisateur.`,
  { label: 'synthese', phase: 'Synthèse' },
)

// ── Carnet inter-runs (⑥) : on consigne les apprentissages du run ──
const inaccessibles = extractions.filter((e) => e.status === 'INACCESSIBLE').map((e) => e._meta.url)
await appendCarnet(inaccessibles)

state.metrics = metrics
state.phasesDone.synthese = true
await saveState(state, 'Synthèse')
log('Rapport final écrit : 04_rapport_final.md · carnet mis à jour')

return {
  run: RUN,
  rapport: `${RUN}/04_rapport_final.md`,
  profil: PROFIL_NAME,
  sources: retenues.length,
  extractions_ok: okExtractions.length,
  origines_independantes: metrics.nbOrigines,
  confirmes: metrics.nbConfirmes,
  corrobores_externe: metrics.nbCorrobores,
  contradictions: metrics.nbContredits,
  orphelins: metrics.nbOrphelins,
  taux_orphelins: Math.round(metrics.tauxOrphelins * 100) + ' %',
  relance: besoinRelance,
  resume: rapport,
}
