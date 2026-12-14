(function (root) {
  "use strict";

  const PN = (root.PN = root.PN || {});
  const main = document.getElementById("contenu");

  const ICON = {
    institution: '<svg class="panel-icon" viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M6 13 L16 6 L26 13 V26 H6 Z"/><path stroke="currentColor" stroke-width="1.7" d="M12 26 V16 H20 V26"/></svg>',
    francais: '<svg class="panel-icon" viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M8 6 H22 L26 10 V26 H8 Z"/><path stroke="currentColor" stroke-width="1.7" d="M12 14 H22 M12 19 H22 M12 24 H18"/></svg>',
    anglais: '<svg class="panel-icon" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="1.7"/><path fill="none" stroke="currentColor" stroke-width="1.7" d="M6 16 H26 M16 6 C13 10 13 22 16 26 C19 22 19 10 16 6"/></svg>',
    cards: '<svg class="panel-icon" viewBox="0 0 32 32" aria-hidden="true"><rect x="8" y="7" width="16" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path stroke="currentColor" stroke-width="1.7" d="M12 4 H24 a2 2 0 0 1 2 2 V22"/></svg>',
    quiz: '<svg class="panel-icon" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="1.7"/><path fill="none" stroke="currentColor" stroke-width="1.7" d="M13 13 a3 3 0 1 1 3.2 3 C15 16.2 15 18 16 18"/><circle cx="16" cy="22" r="0.8" fill="currentColor"/></svg>'
  };

  function route() {
    const raw = (location.hash || "#/").replace(/^#/, "");
    const path = raw.split("?")[0];
    return path.split("/").filter(Boolean);
  }

  function setCurrent(parts) {
    const key = parts[0] || "";
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      const on = link.getAttribute("data-nav") === key;
      link.classList.toggle("is-current", on);
      if (on) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function focusTitle() {
    const title = main.querySelector("h1");
    if (!title) return;
    title.setAttribute("tabindex", "-1");
    title.focus({ preventScroll: true });
  }

  function playEnter() {
    main.classList.remove("is-entering");
    void main.offsetWidth;
    main.classList.add("is-entering");
  }

  function subnavInstitution(current) {
    const items = [
      ["", "Hiérarchie"],
      ["organisation", "Organisation"],
      ["territoire", "Territoire"],
      ["missions", "Missions"],
      ["forces", "Trois forces"],
      ["ministere", "Ministère"]
    ];
    return '<nav class="subnav" aria-label="Institution">' + items.map(function (item) {
      const href = item[0] ? "#/institution/" + item[0] : "#/institution";
      const on = current === item[0];
      return '<a href="' + href + '"' + (on ? ' class="is-current" aria-current="page"' : "") + ">" + item[1] + "</a>";
    }).join("") + "</nav>";
  }

  function subnavMatiere(subject, current) {
    const base = "#/" + subject;
    return '<nav class="subnav" aria-label="Matière">' +
      '<a href="' + base + '"' + (current === "fiches" ? ' class="is-current" aria-current="page"' : "") + ">Fiches</a>" +
      '<a href="' + base + '/exercices"' + (current === "exercices" ? ' class="is-current" aria-current="page"' : "") + ">Exercices</a>" +
      "</nav>";
  }

  function kindLabel(kind) {
    if (kind === "rule") return "Règle";
    if (kind === "example") return "Exemple";
    if (kind === "trap") return "Piège";
    if (kind === "remember") return "À retenir";
    if (kind === "method") return "Méthode";
    if (kind === "compare") return "Comparer";
    return "";
  }

  function schemaHtml(spec) {
    return typeof PN.schema === "function" ? PN.schema(spec) : "";
  }

  function sectionHtml(section, chapter) {
    const kind = section.kind || "";
    const label = kindLabel(kind);
    const head =
      (chapter ? '<p class="chapter-tag">Chapitre ' + chapter + "</p>" : "") +
      (label ? '<p class="block-tag block-tag-' + kind + '">' + label + "</p>" : "") +
      "<h3>" + PN.rich(section.title) + "</h3>";
    return '<section class="lesson-block' + (kind ? " kind-" + kind : "") + '">' + head +
      (section.lead ? '<p class="block-lead">' + PN.rich(section.lead) + "</p>" : "") +
      schemaHtml(section.schema) +
      (section.paragraphs || []).map(function (p) { return "<p>" + PN.rich(p) + "</p>"; }).join("") +
      (section.list ? '<ul class="lesson-list">' + section.list.map(function (item) {
        return "<li>" + PN.rich(item) + "</li>";
      }).join("") + "</ul>" : "") +
      schemaHtml(section.schemaAfter) +
      "</section>";
  }

  function tableHtml(table) {
    if (!table) return "";
    return '<div class="table-wrap"><table class="compare"><caption>' + PN.rich(table.caption || "") +
      "</caption><thead><tr>" + table.headers.map(function (cell) { return "<th>" + PN.rich(cell) + "</th>"; }).join("") +
      "</tr></thead><tbody>" + table.rows.map(function (row) {
        return "<tr>" + row.map(function (cell) { return "<td>" + PN.rich(cell) + "</td>"; }).join("") + "</tr>";
      }).join("") + "</tbody></table></div>";
  }

  function notesHtml(notes) {
    return (notes || []).map(function (note) {
      return '<aside class="callout' + (note.tone === "alert" ? " callout-alert" : "") + '"><strong>' +
        PN.rich(note.title) + "</strong><p>" + PN.rich(note.text) + "</p></aside>";
    }).join("");
  }

  function retenirHtml(items) {
    if (!items || !items.length) return "";
    return '<aside class="retenir"><p class="block-tag block-tag-remember">À retenir</p><ul class="lesson-list">' +
      items.map(function (item) { return "<li>" + PN.rich(item) + "</li>"; }).join("") +
      "</ul></aside>";
  }

  function renderFiche(fiche, chapter) {
    const sections = fiche.sections || [];
    const after = fiche.sectionsAfter || [];
    return '<article class="prose panel" id="fiche-' + PN.esc(fiche.id) + '">' +
      (chapter ? '<p class="chapter-banner"><span>Chapitre ' + chapter + "</span></p>" : "") +
      "<h2>" + PN.rich(fiche.title) + "</h2>" +
      (fiche.intro ? '<p class="fiche-intro">' + PN.rich(fiche.intro) + "</p>" : "") +
      schemaHtml(fiche.schema) +
      sections.map(function (section, index) {
        const num = chapter && (sections.length > 1 || after.length)
          ? chapter + "." + (index + 1)
          : "";
        return sectionHtml(section, num);
      }).join("") +
      tableHtml(fiche.table) +
      after.map(function (section, index) {
        const num = chapter ? chapter + "." + (sections.length + index + 1) : "";
        return sectionHtml(section, num);
      }).join("") +
      retenirHtml(fiche.retenir) +
      notesHtml(fiche.notes) +
      "</article>";
  }

  function badge(kind) {
    return '<span class="badge badge-' + kind + '">' + PN.esc(PN.kindLabel(kind)) + "</span>";
  }

  function gradeImage(grade, variant) {
    if (grade.image) {
      const cls = variant === "mini" ? "grade-photo grade-photo-mini" : "grade-photo";
      return '<img class="' + cls + '" src="' + PN.esc(grade.image) + '" alt="Insigne : ' +
        PN.esc(grade.name) + '" loading="lazy" width="' + (variant === "mini" ? "72" : "180") +
        '" height="' + (variant === "mini" ? "120" : "300") + '">';
    }
    return PN.insigniaSvg(grade.insignia, variant);
  }

  function renderHome() {
    document.title = "Préparation Concours Police Nationale";
    const decks = PN.paquets.map(function (deck) {
      return '<a class="panel panel-link" href="#/flashcards/' + deck.id + '">' + ICON.cards +
        '<h2 class="panel-title">' + PN.esc(deck.title) + "</h2>" +
        '<p class="panel-text">' + PN.esc(deck.text) + "</p></a>";
    }).join("");
    const qcms = [
      ["institution", "QCM Institution"],
      ["francais", "QCM Français"],
      ["anglais", "QCM Anglais"]
    ].map(function (item) {
      return '<a class="panel panel-link" href="#/qcm/' + item[0] + '">' + ICON.quiz +
        '<h2 class="panel-title">' + item[1] + "</h2>" +
        '<p class="panel-text">Questions corrigées, sur plusieurs niveaux.</p></a>';
    }).join("");

    main.innerHTML =
      '<section class="hero">' +
      '<p class="eyebrow">Concours de gardien de la paix</p>' +
      "<h1>Préparation Concours Police Nationale</h1>" +
      '<p class="lead">Cet outil rassemble les repères institutionnels, le français et l’anglais utiles pour préparer le concours. Ouvrez une matière : les fiches, les questions et les cartes mémoire sont immédiatement utilisables. Aucun compte n’est demandé.</p>' +
      schemaHtml("parcours-revision") +
      "</section>" +
      '<div class="cards-3">' +
      '<a class="panel panel-link accent-blue" href="#/institution">' + ICON.institution +
      '<p class="kicker">Rubrique</p><h2 class="panel-title">Institution et hiérarchie</h2>' +
      '<p class="panel-text">Grades, insignes, directions, territoire, et la place de la police parmi les forces de sécurité.</p><span class="go">Commencer</span></a>' +
      '<a class="panel panel-link accent-white" href="#/francais">' + ICON.francais +
      '<p class="kicker">Rubrique</p><h2 class="panel-title">Français</h2>' +
      '<p class="panel-text">Orthographe, grammaire, conjugaison, accords, homophones et textes à comprendre.</p><span class="go">Commencer</span></a>' +
      '<a class="panel panel-link accent-red" href="#/anglais">' + ICON.anglais +
      '<p class="kicker">Rubrique</p><h2 class="panel-title">Anglais</h2>' +
      '<p class="panel-text">Vocabulaire courant et policier, grammaire, traduction et compréhension écrite.</p><span class="go">Commencer</span></a>' +
      "</div>" +
      '<div class="section-head"><h2>Accès rapide aux flashcards</h2></div>' +
      '<div class="access-grid">' + decks + "</div>" +
      '<div class="section-head"><h2>Accès rapide aux QCM</h2></div>' +
      '<div class="cards-3">' + qcms + "</div>";
  }

  function renderHierarchie() {
    document.title = "Hiérarchie — Préparation Concours Police Nationale";
    const ranked = PN.grades.filter(function (grade) { return grade.rank; }).sort(function (a, b) { return a.rank - b.rank; });
    const ladder = PN.grades.slice().sort(function (a, b) { return a.order - b.order; });
    const ordre = ranked.map(function (grade) {
      return '<li data-group="' + grade.group + '"><span><strong>' + PN.esc(grade.name) +
        "</strong> · " + PN.esc(grade.corpsShort) + "</span></li>";
    }).join("");
    const rows = ladder.map(function (grade) {
      return '<button type="button" class="ladder-row" data-jump="grade-' + grade.id + '" data-group="' + grade.group +
        '" data-kind="' + grade.kind + '">' + gradeImage(grade, "mini") +
        "<span><strong>" + PN.esc(grade.name) + "</strong><br><small>" + PN.esc(grade.position) +
        "</small></span>" + badge(grade.kind) + "</button>";
    }).join("");
    const cards = ladder.map(function (grade) {
      return '<article class="grade-card panel" id="grade-' + grade.id + '" data-group="' + grade.group +
        '" data-kind="' + grade.kind + '"><div class="insigne-block">' + gradeImage(grade) +
        '<p class="insigne-caption">' + PN.rich(grade.insigniaText) + "</p></div><div>" +
        '<p class="kicker">' + PN.esc(grade.corpsShort) + " · " + PN.esc(PN.kindLabel(grade.kind)) + "</p>" +
        "<h3>" + PN.esc(grade.name) + "</h3>" +
        "<p>Appellation usuelle : <strong>" + PN.esc(grade.appellation) + "</strong>. " + PN.rich(grade.summary) + "</p>" +
        "<ul class=\"duties lesson-list\">" + grade.duties.map(function (duty) { return "<li>" + PN.rich(duty) + "</li>"; }).join("") + "</ul>" +
        "<p class=\"watch\"><strong>Place. </strong>" + PN.rich(grade.position) +
        (grade.watch ? " " + PN.rich(grade.watch) : "") + "</p></div></article>";
    }).join("");

    main.innerHTML = subnavInstitution("") +
      "<h1>Institution et hiérarchie</h1>" +
      '<p class="lead">L’ordre à retenir va du grade le moins élevé au plus élevé. Les passages <mark class="hl">surlignés</mark> et <strong>en gras</strong> sont les points du concours. Les images et schémas aident à mémoriser avant le détail du texte.</p>' +
      schemaHtml("corps-actifs") +
      '<div class="corps-grid">' + PN.corpsTextes.map(function (corps) {
        return '<article class="corps-card panel"><h2>' + PN.esc(corps.title) + "</h2><p>" + PN.rich(corps.text) + "</p></article>";
      }).join("") + "</div>" +
      notesHtml(PN.reperes) +
      '<div class="chips" role="toolbar" aria-label="Filtrer la hiérarchie">' +
      '<button type="button" class="chip is-on" data-filter="tous">Tous</button>' +
      '<button type="button" class="chip" data-filter="cea">Encadrement</button>' +
      '<button type="button" class="chip" data-filter="cc">Commandement</button>' +
      '<button type="button" class="chip" data-filter="ccd">Conception</button>' +
      '<button type="button" class="chip" data-filter="emploi">Emplois</button>' +
      '<button type="button" class="chip" data-filter="hors">Hors corps</button></div>' +
      '<section id="ordre-grades"><h2>Ordre des grades</h2>' +
      '<p class="mnemonic">Gardien de la paix, brigadier-chef, major — capitaine, commandant, commandant divisionnaire — commissaire, commissaire divisionnaire, commissaire général.</p>' +
      '<ol class="rank-list">' + ordre + "</ol></section>" +
      "<h2>Du moins élevé au plus élevé</h2>" +
      '<p class="mnemonic">La liste commence avant le corps, par le cadet et le policier adjoint, puis suit les échelons, les appellations, les grades et les emplois. Un badge précise de quoi il s’agit.</p>' +
      '<div class="ladder">' + rows + "</div>" +
      '<div class="section-head"><h2>Fiches de grade</h2></div>' +
      '<div class="grade-grid">' + cards + "</div>";

    main.querySelectorAll("[data-jump]").forEach(function (button) {
      button.addEventListener("click", function () {
        const node = document.getElementById(button.getAttribute("data-jump"));
        if (node && !node.hidden) node.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    main.querySelectorAll("[data-filter]").forEach(function (button) {
      button.addEventListener("click", function () {
        const id = button.getAttribute("data-filter");
        main.querySelectorAll("[data-filter]").forEach(function (chip) {
          chip.classList.toggle("is-on", chip === button);
        });
        main.querySelectorAll("[data-group]").forEach(function (node) {
          const group = node.getAttribute("data-group");
          const kind = node.getAttribute("data-kind");
          let show = true;
          if (id === "emploi") show = kind === "emploi";
          else if (id !== "tous") show = group === id;
          node.hidden = !show;
        });
        const bloc = document.getElementById("ordre-grades");
        bloc.hidden = id === "emploi" || id === "hors";
        bloc.querySelectorAll("li").forEach(function (item) {
          item.hidden = id !== "tous" && id !== "emploi" && id !== "hors" && item.getAttribute("data-group") !== id;
        });
      });
    });
  }

  function renderInstitutionFiche(id) {
    const index = PN.fichesInstitution.findIndex(function (item) { return item.id === id; });
    const fiche = index >= 0 ? PN.fichesInstitution[index] : null;
    document.title = (fiche ? fiche.title : "Institution") + " — Préparation Concours Police Nationale";
    if (!fiche) {
      main.innerHTML = subnavInstitution(id) + "<h1>Page introuvable</h1><p><a href=\"#/institution\">Retour à la hiérarchie</a></p>";
      return;
    }
    main.innerHTML = subnavInstitution(id) +
      "<h1>" + PN.esc(fiche.title) + "</h1>" +
      '<p class="lead">Lisez le chapitre, retenez les passages surlignés, puis vérifiez avec un QCM.</p>' +
      renderFiche(fiche, index + 1);
  }

  function renderFiches(subject) {
    const fiches = subject === "francais" ? PN.fichesFrancais : PN.fichesAnglais;
    const label = PN.matieres[subject].label;
    document.title = label + " — Préparation Concours Police Nationale";
    const chips = fiches.map(function (fiche, index) {
      return '<button type="button" class="chip" data-scroll="fiche-' + fiche.id + '"><span class="chip-num">' +
        (index + 1) + "</span> " + PN.esc(fiche.title) + "</button>";
    }).join("");
    main.innerHTML = subnavMatiere(subject, "fiches") +
      "<h1>" + PN.esc(label) + "</h1>" +
      '<p class="lead">Chaque chapitre met en évidence la règle, les exemples et les pièges. Les passages <mark class="hl">surlignés</mark>, <span class="u">soulignés</span> et <strong>en gras</strong> sont ceux à mémoriser avant les exercices.</p>' +
      '<div class="btn-row"><a class="btn btn-primary" href="#/' + subject + '/exercices">Faire des exercices</a></div>' +
      '<nav class="sommaire panel" aria-label="Sommaire des chapitres"><p class="kicker">Sommaire</p><ol class="sommaire-list">' +
      fiches.map(function (fiche, index) {
        return '<li><button type="button" class="sommaire-link" data-scroll="fiche-' + fiche.id +
          '"><span>Chapitre ' + (index + 1) + "</span><strong>" + PN.esc(fiche.title) + "</strong></button></li>";
      }).join("") +
      "</ol></nav>" +
      '<div class="chips">' + chips + "</div>" +
      fiches.map(function (fiche, index) { return renderFiche(fiche, index + 1); }).join("");
    main.querySelectorAll("[data-scroll]").forEach(function (button) {
      button.addEventListener("click", function () {
        const node = document.getElementById(button.getAttribute("data-scroll"));
        if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function renderExercices(subject, from) {
    const label = PN.matieres[subject].label;
    const fromQcm = from === "qcm";
    document.title = (fromQcm ? "QCM — " + label : "Exercices de " + label.toLowerCase()) + " — Préparation Concours Police Nationale";
    const themes = PN.matieres[subject].themes;
    const options = '<option value="tous">Tous les thèmes</option>' + themes.map(function (theme) {
      return '<option value="' + theme[0] + '">' + PN.esc(theme[1]) + "</option>";
    }).join("");
    const heading = fromQcm
      ? '<p class="kicker"><a href="#/qcm">QCM</a></p><h1>QCM — ' + PN.esc(label) + "</h1>"
      : subnavMatiere(subject, "exercices") + "<h1>Exercices de " + PN.esc(label.toLowerCase()) + "</h1>";
    main.innerHTML = heading +
      '<form class="toolbar" id="setup">' +
      '<label class="field">Thème<select class="select" name="theme">' + options + "</select></label>" +
      '<label class="field">Niveau<select class="select" name="niveau"><option value="tous">Tous</option><option value="facile">Facile</option><option value="moyen">Moyen</option><option value="difficile">Difficile</option></select></label>' +
      '<label class="check"><input type="checkbox" name="melange" checked> Mélanger</label>' +
      '<button type="submit" class="btn btn-primary">Commencer</button></form>' +
      '<div id="exercice"></div>';

    main.querySelector("#setup").addEventListener("submit", function (event) {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const theme = data.get("theme");
      const niveau = data.get("niveau");
      const filtered = PN.questions.filter(function (question) {
        if (question.subject !== subject) return false;
        if (theme !== "tous" && question.theme !== theme) return false;
        if (niveau !== "tous" && question.difficulty !== niveau) return false;
        return true;
      });
      const host = document.getElementById("exercice");
      if (!filtered.length) {
        host.innerHTML = '<p class="callout">Aucune question pour cette sélection.</p>';
        return;
      }
      form.hidden = true;
      const themeName = theme === "tous" ? "tous thèmes" : PN.themeLabel(subject, theme);
      PN.Quiz.mount(host, filtered, {
        title: label + " · " + themeName,
        shuffle: data.get("melange") === "on",
        onQuit: function () {
          form.hidden = false;
          host.innerHTML = "";
        }
      });
    });
  }

  function renderFlashPicker() {
    document.title = "Flashcards — Préparation Concours Police Nationale";
    main.innerHTML = "<h1>Flashcards</h1>" +
      '<p class="lead">Une question au recto. Cliquez sur la carte pour lire la réponse et l’explication. Les flèches changent de carte, la barre d’espace la retourne.</p>' +
      '<div class="access-grid">' + PN.paquets.map(function (deck) {
        const count = PN.cartes.filter(function (card) { return card.deck === deck.id; }).length;
        return '<a class="panel panel-link" href="#/flashcards/' + deck.id + '">' + ICON.cards +
          '<h2 class="panel-title">' + PN.esc(deck.title) + "</h2>" +
          '<p class="panel-text">' + PN.esc(deck.text) + " " + count + " cartes.</p></a>";
      }).join("") + "</div>";
  }

  function renderDeck(id) {
    const deck = PN.paquets.find(function (item) { return item.id === id; });
    if (!deck) {
      main.innerHTML = "<h1>Paquet introuvable</h1><p><a href=\"#/flashcards\">Tous les paquets</a></p>";
      return;
    }
    document.title = deck.title + " — Flashcards";
    const cards = PN.cartes.filter(function (card) { return card.deck === id; });
    main.innerHTML = '<p class="kicker"><a href="#/flashcards">Flashcards</a></p><h1>' + PN.esc(deck.title) + "</h1>" +
      '<div id="paquet"></div>';
    PN.Cards.mount(document.getElementById("paquet"), cards);
  }

  function renderQcmPicker() {
    document.title = "QCM — Préparation Concours Police Nationale";
    main.innerHTML = "<h1>QCM</h1>" +
      '<p class="lead">Choisissez une matière. Chaque question indique tout de suite si la réponse est bonne, puis explique la règle. Il n’y a pas de note enregistrée.</p>' +
      '<div class="cards-3">' +
      '<a class="panel panel-link accent-blue" href="#/qcm/institution">' + ICON.quiz + '<h2 class="panel-title">Institution</h2><p class="panel-text">Grades, organisation, missions et forces de sécurité.</p></a>' +
      '<a class="panel panel-link accent-white" href="#/qcm/francais">' + ICON.quiz + '<h2 class="panel-title">Français</h2><p class="panel-text">Orthographe, accords, conjugaison, syntaxe et textes.</p></a>' +
      '<a class="panel panel-link accent-red" href="#/qcm/anglais">' + ICON.quiz + '<h2 class="panel-title">Anglais</h2><p class="panel-text">Vocabulaire, grammaire, traduction et compréhension.</p></a>' +
      "</div>";
  }

  function render() {
    PN.Cards.unmount();
    const parts = route();
    setCurrent(parts);
    const page = parts[0] || "";
    if (!page) renderHome();
    else if (page === "institution") {
      if (!parts[1]) renderHierarchie();
      else renderInstitutionFiche(parts[1]);
    } else if (page === "francais" || page === "anglais") {
      if (parts[1] === "exercices") renderExercices(page);
      else if (!parts[1]) renderFiches(page);
      else main.innerHTML = "<h1>Page introuvable</h1><p><a href=\"#/" + page + "\">Retour</a></p>";
    } else if (page === "flashcards") {
      if (!parts[1]) renderFlashPicker();
      else renderDeck(parts[1]);
    } else if (page === "qcm") {
      if (!parts[1]) renderQcmPicker();
      else if (PN.matieres[parts[1]]) renderExercices(parts[1], "qcm");
      else main.innerHTML = "<h1>Page introuvable</h1><p><a href=\"#/qcm\">Retour aux QCM</a></p>";
    } else {
      main.innerHTML = "<h1>Page introuvable</h1><p><a href=\"#/\">Retour à l’accueil</a></p>";
    }
    playEnter();
    focusTitle();
  }

  window.addEventListener("hashchange", render);
  render();

  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})(typeof window !== "undefined" ? window : globalThis);
