const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const files = [
  "js/util.js",
  "js/schemas.js",
  "js/insignia.js",
  "js/data/catalogue.js",
  "js/data/grades.js",
  "js/data/institution.js",
  "js/data/francais.js",
  "js/data/anglais.js",
  "js/quiz.js",
  "js/cards.js"
];

const context = { console: console };
context.globalThis = context;
context.window = context;
vm.createContext(context);
files.forEach(function (file) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
});

const PN = context.PN;
const errors = [];

function fail(message) {
  errors.push(message);
}

if (PN.canon("  The Witness. ") !== "the witness") fail("canon anglais");
if (PN.canon("à") === PN.canon("a")) fail("les accents ne doivent pas disparaître");
if (!PN.insigniaSvg({ style: "lezarde", count: 2 }).includes("<svg")) fail("insigne");
PN.grades.forEach(function (grade) {
  if (!grade.image) fail("grade sans image : " + grade.id);
  else if (!fs.existsSync(path.join(root, grade.image))) fail("fichier manquant : " + grade.image);
});
if (!PN.rich("**gras** et ==sur== et __sous__ et `code`").includes("<strong>gras</strong>")) fail("rich gras");
if (!PN.rich("==sur==").includes('<mark class="hl">sur</mark>')) fail("rich surlignage");
if (!PN.rich("__sous__").includes('<span class="u">sous</span>')) fail("rich souligné");
if (PN.rich("<script>").includes("<script>")) fail("rich doit échapper le HTML");
["fichesFrancais", "fichesAnglais", "fichesInstitution"].forEach(function (key) {
  (PN[key] || []).forEach(function (fiche) {
    if (!fiche.retenir || !fiche.retenir.length) fail(key + " sans retenir : " + fiche.id);
    (fiche.sections || []).concat(fiche.sectionsAfter || []).forEach(function (section) {
      if (!section.kind) fail("section sans kind : " + fiche.id + " / " + section.title);
    });
  });
});

const ids = new Set();
PN.questions.forEach(function (question) {
  if (ids.has(question.id)) fail("id en double " + question.id);
  ids.add(question.id);
  if (!PN.matieres[question.subject]) fail("matière " + question.id);
  const themes = PN.matieres[question.subject].themes.map(function (item) { return item[0]; });
  if (themes.indexOf(question.theme) === -1) fail("thème " + question.id);
  if (["facile", "moyen", "difficile"].indexOf(question.difficulty) === -1) fail("niveau " + question.id);
  if (!question.explanation || question.explanation.length < 40) fail("explication " + question.id);
  if (question.type === "qcm" || question.type === "correction") {
    if (!question.choices || question.choices.length < 3 || question.choices.length > 4) fail("choix " + question.id);
    if (question.answer < 0 || question.answer >= question.choices.length) fail("index " + question.id);
  } else if (question.type === "cloze") {
    if (!question.answers || !question.answers.length) fail("réponses " + question.id);
  } else fail("type " + question.id);
  if (question.type === "correction" && !question.faulty) fail("phrase " + question.id);
  if (question.passage && !PN.passages[question.passage]) fail("passage " + question.id);
});

["institution", "francais", "anglais"].forEach(function (subject) {
  ["facile", "moyen", "difficile"].forEach(function (level) {
    const count = PN.questions.filter(function (question) {
      return question.subject === subject && question.difficulty === level;
    }).length;
    if (count < 4) fail(subject + " " + level + " : " + count);
  });
});

const ranks = PN.grades.filter(function (grade) { return grade.rank; }).sort(function (a, b) { return a.rank - b.rank; });
if (ranks.map(function (grade) { return grade.rank; }).join(",") !== "1,2,3,4,5,6,7,8,9") fail("rangs");
const expected = [
  "Gardien de la paix",
  "Brigadier-chef de police",
  "Major de police",
  "Capitaine de police",
  "Commandant de police",
  "Commandant divisionnaire",
  "Commissaire de police",
  "Commissaire divisionnaire",
  "Commissaire général"
];
ranks.forEach(function (grade, index) {
  if (grade.name.indexOf(expected[index].split(" ")[0]) !== 0 && grade.name !== expected[index]) {
    if (grade.name !== expected[index]) fail("grade " + grade.rank + " " + grade.name);
  }
});

PN.paquets.forEach(function (deck) {
  const count = PN.cartes.filter(function (card) { return card.deck === deck.id; }).length;
  if (count < 12) fail("paquet " + deck.id + " : " + count);
  PN.cartes.filter(function (card) { return card.deck === deck.id; }).forEach(function (card) {
    if (!card.front || !card.back || !card.explain) fail("carte incomplète " + card.id);
  });
});

PN.grades.forEach(function (grade) {
  const svg = PN.insigniaSvg(grade.insignia);
  if (!svg.includes("<svg")) fail("insigne " + grade.id);
  if (!grade.summary || !grade.duties.length || !grade.insigniaText) fail("fiche grade " + grade.id);
});

if (!PN.schema || !PN.schemaPresets) fail("moteur de schémas manquant");
Object.keys(PN.schemaPresets).forEach(function (id) {
  const html = PN.schema(id);
  if (!html || html.indexOf("schema") === -1) fail("schéma vide : " + id);
});
function checkSchemaRef(ref, where) {
  if (!ref) return;
  if (typeof ref === "string") {
    if (!PN.schemaPresets[ref]) fail("schéma inconnu " + ref + " dans " + where);
    return;
  }
  if (!ref.type) fail("schéma inline sans type dans " + where);
}
["fichesFrancais", "fichesAnglais", "fichesInstitution"].forEach(function (key) {
  (PN[key] || []).forEach(function (fiche) {
    checkSchemaRef(fiche.schema, key + "/" + fiche.id);
    (fiche.sections || []).concat(fiche.sectionsAfter || []).forEach(function (section) {
      checkSchemaRef(section.schema, fiche.id + "/" + section.title);
      checkSchemaRef(section.schemaAfter, fiche.id + "/" + section.title + "/after");
    });
  });
});
const schemaCount = ["fichesFrancais", "fichesAnglais", "fichesInstitution"].reduce(function (sum, key) {
  return sum + (PN[key] || []).filter(function (fiche) {
    return fiche.schema || (fiche.sections || []).some(function (s) { return s.schema; }) ||
      (fiche.sectionsAfter || []).some(function (s) { return s.schema; });
  }).length;
}, 0);
if (schemaCount < 10) fail("trop peu de fiches schématisées : " + schemaCount);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

const bySubject = {};
PN.questions.forEach(function (question) {
  bySubject[question.subject] = (bySubject[question.subject] || 0) + 1;
});
console.log("questions", bySubject, "cartes", PN.cartes.length, "grades", PN.grades.length);
