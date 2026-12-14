(function (root) {
  "use strict";

  const PN = (root.PN = root.PN || {});

  function esc(value) {
    return PN.esc ? PN.esc(value) : String(value ?? "");
  }

  function rich(value) {
    return PN.rich ? PN.rich(value) : esc(value);
  }

  function wrap(title, body, tone) {
    return (
      '<figure class="schema' + (tone ? " schema--"+ tone : "") + '">' +
      (title ? '<figcaption class="schema-title">' + rich(title) + "</figcaption>" : "") +
      '<div class="schema-body">' + body + "</div>" +
      "</figure>"
    );
  }

  function flow(spec) {
    const steps = (spec.steps || []).map(function (step, index) {
      const label = typeof step === "string" ? step : step.label;
      const note = typeof step === "string" ? "" : step.note;
      return (
        '<li class="schema-step">' +
        '<span class="schema-step-num">' + (index + 1) + "</span>" +
        '<span class="schema-step-body"><strong>' + rich(label) + "</strong>" +
        (note ? '<small>' + rich(note) + "</small>" : "") +
        "</span></li>"
      );
    }).join("");
    return wrap(spec.title, '<ol class="schema-flow">' + steps + "</ol>", "flow");
  }

  function split(spec) {
    const cols = (spec.cols || []).map(function (col) {
      return (
        '<div class="schema-col">' +
        '<p class="schema-col-title">' + rich(col.title) + "</p>" +
        (col.text ? "<p>" + rich(col.text) + "</p>" : "") +
        (col.items ? "<ul>" + col.items.map(function (item) {
          return "<li>" + rich(item) + "</li>";
        }).join("") + "</ul>" : "") +
        "</div>"
      );
    }).join('<div class="schema-vs" aria-hidden="true">≠</div>');
    return wrap(spec.title, '<div class="schema-split">' + cols + "</div>", "split");
  }

  function cards(spec) {
    const items = (spec.items || []).map(function (item) {
      return (
        '<div class="schema-card' + (item.tone ? " tone-" + item.tone : "") + '">' +
        (item.kicker ? '<p class="schema-kicker">' + rich(item.kicker) + "</p>" : "") +
        "<strong>" + rich(item.title) + "</strong>" +
        (item.text ? "<p>" + rich(item.text) + "</p>" : "") +
        "</div>"
      );
    }).join("");
    return wrap(spec.title, '<div class="schema-cards">' + items + "</div>", "cards");
  }

  function pyramid(spec) {
    const rows = (spec.rows || []).map(function (row) {
      const cells = (row.items || row).map(function (item) {
        if (typeof item === "string") {
          return '<span class="schema-pill">' + rich(item) + "</span>";
        }
        return (
          '<span class="schema-pill' + (item.tone ? " tone-" + item.tone : "") + '">' +
          rich(item.label || item.title) +
          (item.note ? '<small>' + rich(item.note) + "</small>" : "") +
          "</span>"
        );
      }).join("");
      return (
        '<div class="schema-row">' +
        (row.label ? '<p class="schema-row-label">' + rich(row.label) + "</p>" : "") +
        '<div class="schema-pills">' + cells + "</div></div>"
      );
    }).join("");
    return wrap(spec.title, '<div class="schema-pyramid">' + rows + "</div>", "pyramid");
  }

  function tree(spec) {
    function node(item) {
      if (!item) return "";
      if (item.leaf) {
        return '<div class="schema-leaf' + (item.ok === false ? " is-bad" : item.ok ? " is-ok" : "") + '">' +
          rich(item.leaf) + "</div>";
      }
      return (
        '<div class="schema-branch">' +
        '<p class="schema-q">' + rich(item.q) + "</p>" +
        '<div class="schema-answers">' +
        (item.yes ? '<div class="schema-arm"><span class="schema-edge">oui</span>' + node(item.yes) + "</div>" : "") +
        (item.no ? '<div class="schema-arm"><span class="schema-edge">non</span>' + node(item.no) + "</div>" : "") +
        (item.branches || []).map(function (branch) {
          return '<div class="schema-arm"><span class="schema-edge">' + rich(branch.when) + "</span>" +
            node(branch.then) + "</div>";
        }).join("") +
        "</div></div>"
      );
    }
    return wrap(spec.title, node(spec.root), "tree");
  }

  function formula(spec) {
    const lines = (spec.lines || []).map(function (line) {
      return '<p class="schema-formula-line">' + rich(line) + "</p>";
    }).join("");
    return wrap(spec.title, '<div class="schema-formula">' + lines + "</div>", "formula");
  }

  function map(spec) {
    const nodes = (spec.nodes || []).map(function (item, index) {
      return (
        '<li style="--i:' + index + '">' +
        "<strong>" + rich(item.title) + "</strong>" +
        (item.text ? "<span>" + rich(item.text) + "</span>" : "") +
        "</li>"
      );
    }).join("");
    return wrap(
      spec.title,
      '<div class="schema-hub">' +
      '<div class="schema-hub-core"><strong>' + rich(spec.center || "Centre") + "</strong></div>" +
      '<ul class="schema-hub-list">' + nodes + "</ul></div>",
      "hub"
    );
  }

  const PRESETS = {
    "corps-actifs": {
      type: "pyramid",
      title: "Les trois corps actifs",
      rows: [
        { label: "Conception et direction", items: [
          { label: "Commissaire", tone: "gold" },
          { label: "Commissaire divisionnaire", tone: "gold" },
          { label: "Commissaire général", tone: "gold" }
        ]},
        { label: "Commandement", items: [
          { label: "Capitaine", tone: "silver" },
          { label: "Commandant", tone: "silver" },
          { label: "Commandant divisionnaire", tone: "silver" }
        ]},
        { label: "Encadrement et application", items: [
          { label: "Gardien", tone: "blue" },
          { label: "Brigadier-chef", tone: "blue" },
          { label: "Major", tone: "blue" }
        ]}
      ]
    },
    "chaine-territoire": {
      type: "flow",
      title: "Chaîne territoriale",
      steps: [
        { label: "Ministre de l’Intérieur", note: "Autorité politique" },
        { label: "DGPN", note: "Direction générale" },
        { label: "Directeur zonal", note: "Sauf zone de Paris" },
        { label: "Directeur départemental", note: "Ou interdépartemental" },
        { label: "Circonscription / commissariat", note: "Échelon de base" }
      ]
    },
    "admin-judiciaire": {
      type: "split",
      title: "Deux polices, un même agent",
      cols: [
        {
          title: "Police administrative",
          text: "Prévenir le trouble.",
          items: ["Ministre, préfet, maire", "Secourir, disperser, protéger", "Avant l’infraction"]
        },
        {
          title: "Police judiciaire",
          text: "Constater et rechercher.",
          items: ["Procureur / juge d’instruction", "PV, preuves, auteurs", "Dès qu’il y a infraction"]
        }
      ]
    },
    "opj-apj": {
      type: "cards",
      title: "Trois qualités pénales",
      items: [
        { kicker: "Art. 16", title: "OPJ", text: "Peut décider une garde à vue.", tone: "ok" },
        { kicker: "Art. 20", title: "APJ", text: "Seconde l’OPJ. Pas de GAV.", tone: "mid" },
        { kicker: "Art. 21", title: "APJA", text: "Pouvoirs limités (PA, PM…).", tone: "soft" }
      ]
    },
    "trois-forces": {
      type: "cards",
      title: "Trois forces, trois rattachements",
      items: [
        { kicker: "État · civil", title: "Police nationale", text: "Ministre de l’Intérieur. Zones urbaines.", tone: "blue" },
        { kicker: "État · militaire", title: "Gendarmerie", text: "Intérieur + Armées. Rural et voies.", tone: "mid" },
        { kicker: "Commune", title: "Police municipale", text: "Sous le maire. APJA.", tone: "soft" }
      ]
    },
    "directions-actives": {
      type: "map",
      title: "Autour du DGPN",
      center: "DGPN",
      nodes: [
        { title: "DNSP", text: "Sécurité publique" },
        { title: "DNPJ", text: "Police judiciaire" },
        { title: "DNPAF", text: "Frontières" },
        { title: "DNRT", text: "Renseignement" },
        { title: "DCCRS", text: "CRS" },
        { title: "IGPN", text: "Contrôle" },
        { title: "Académie", text: "Formation" },
        { title: "RAID / SDLP / SNPS", text: "Unités et science" }
      ]
    },
    "ministeres": {
      type: "split",
      title: "Intérieur ≠ Justice",
      cols: [
        {
          title: "Intérieur",
          items: ["Administre la police", "Préfet : police administrative", "DGSI et gendarmerie (emploi)"]
        },
        {
          title: "Justice",
          items: ["Parquet et juridictions", "Procureur : police judiciaire", "Prisons"]
        }
      ]
    },
    "participe-passe": {
      type: "tree",
      title: "Accord du participe passé",
      root: {
        q: "Auxiliaire ?",
        branches: [
          {
            when: "être",
            then: { leaf: "Accord avec le sujet → elle est partie", ok: true }
          },
          {
            when: "avoir",
            then: {
              q: "COD placé avant le verbe ?",
              yes: { leaf: "Accord avec le COD → les lettres qu’il a vues", ok: true },
              no: { leaf: "Invariable → elle a vu les lettres", ok: false }
            }
          }
        ]
      }
    },
    "si-conditionnel": {
      type: "formula",
      title: "Après « si »",
      lines: [
        "Si + **imparfait** → **conditionnel** présent",
        "Si + **plus-que-parfait** → **conditionnel** passé",
        "__Jamais__ : Si + conditionnel"
      ]
    },
    "homophones-cles": {
      type: "cards",
      title: "Test rapide",
      items: [
        { title: "a / à", text: "Remplacer par **avait** → verbe `a`.", tone: "ok" },
        { title: "et / est", text: "Remplacer par **était** → verbe `est`.", tone: "mid" },
        { title: "on / ont", text: "Remplacer par **ils avaient** → `ont`.", tone: "soft" }
      ]
    },
    "vols-anglais": {
      type: "cards",
      title: "Theft · Robbery · Burglary",
      items: [
        { kicker: "Vol", title: "Theft", text: "Prendre le bien d’autrui.", tone: "soft" },
        { kicker: "Violence", title: "Robbery", text: "Vol avec menace ou force.", tone: "mid" },
        { kicker: "Lieu", title: "Burglary", text: "Entrer pour voler.", tone: "ok" }
      ]
    },
    "temps-anglais": {
      type: "formula",
      title: "Choisir le temps",
      lines: [
        "**Present simple** → habitude · `He works`",
        "**Be + -ing** → en cours · `He is writing`",
        "**Present perfect** → lien maintenant · `has worked since 2020`",
        "**Past simple** → daté et clos · `worked in 2020`"
      ]
    },
    "comprehension-methode": {
      type: "flow",
      title: "Méthode de lecture",
      steps: [
        { label: "Lire la question", note: "Avant le texte" },
        { label: "Repérer la phrase exacte", note: "Dans le passage" },
        { label: "Écarter l’info ajoutée", note: "Piège classique" },
        { label: "Vérifier les limites", note: "seulement, avant, même si" }
      ]
    },
    "fonctions-phrase": {
      type: "split",
      title: "COD ou COI ?",
      cols: [
        {
          title: "COD",
          text: "Sans préposition · « quoi ? »",
          items: ["rédige le PV", "arrête le suspect", "saisit le téléphone"]
        },
        {
          title: "COI",
          text: "Avec préposition · « à qui ? »",
          items: ["parle à la plaignante", "répond au major", "pense à l’enquête"]
        }
      ]
    },
    "modaux-anglais": {
      type: "cards",
      title: "Must · must not · don’t have to",
      items: [
        { kicker: "Obligation", title: "must", text: "Vous devez.", tone: "ok" },
        { kicker: "Interdiction", title: "must not", text: "Vous n’avez pas le droit.", tone: "mid" },
        { kicker: "Pas obligatoire", title: "don’t have to", text: "Ce n’est pas nécessaire.", tone: "soft" }
      ]
    },
    "parcours-revision": {
      type: "flow",
      title: "Parcours de révision",
      steps: [
        { label: "Lire la fiche", note: "Schéma puis détail" },
        { label: "Flashcards", note: "Mémoriser les repères" },
        { label: "QCM", note: "Vérifier sous contrainte" },
        { label: "Revenir aux pièges", note: "Notes alertes" }
      ]
    }
  };

  function render(spec) {
    if (!spec) return "";
    if (typeof spec === "string") {
      spec = PRESETS[spec];
      if (!spec) return "";
    }
    const type = spec.type || "cards";
    if (type === "flow") return flow(spec);
    if (type === "split") return split(spec);
    if (type === "cards") return cards(spec);
    if (type === "pyramid") return pyramid(spec);
    if (type === "tree") return tree(spec);
    if (type === "formula") return formula(spec);
    if (type === "map" || type === "hub") return map(spec);
    return "";
  }

  PN.schema = render;
  PN.schemaPresets = PRESETS;
})(typeof window !== "undefined" ? window : globalThis);
