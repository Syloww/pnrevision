(function (root) {
  "use strict";

  const PN = (root.PN = root.PN || {});

  PN.questions = [];
  PN.cartes = [];
  PN.passages = {};

  PN.matieres = {
    institution: {
      label: "Institution",
      themes: [
        ["grades", "Grades et hiérarchie"],
        ["organisation", "Organisation"],
        ["territoire", "Territoire"],
        ["missions", "Missions et cadre juridique"],
        ["forces", "Police, gendarmerie, municipale"],
        ["ministere", "Ministère de l'Intérieur"]
      ]
    },
    francais: {
      label: "Français",
      themes: [
        ["orthographe", "Orthographe"],
        ["grammaire", "Grammaire"],
        ["conjugaison", "Conjugaison"],
        ["vocabulaire", "Vocabulaire"],
        ["accords", "Accords"],
        ["syntaxe", "Syntaxe"],
        ["homophones", "Homophones"],
        ["comprehension", "Compréhension"]
      ]
    },
    anglais: {
      label: "Anglais",
      themes: [
        ["vocabulaire", "Vocabulaire"],
        ["grammaire", "Grammaire"],
        ["conjugaison", "Conjugaison et temps"],
        ["expressions", "Expressions"],
        ["traduction", "Traduction"],
        ["comprehension", "Compréhension"]
      ]
    }
  };

  PN.paquets = [
    {
      id: "grades",
      title: "Grades et insignes",
      text: "Ordre des grades, appellations et lecture des galons."
    },
    {
      id: "institution",
      title: "Institution",
      text: "Directions, territoire, missions et cadres juridiques."
    },
    {
      id: "francais",
      title: "Règles de français",
      text: "Accords, homophones, conjugaison et tournures du concours."
    },
    {
      id: "anglais",
      title: "Vocabulaire anglais",
      text: "Mots courants et vocabulaire professionnel de police."
    }
  ];

  PN.themeLabel = function themeLabel(subject, theme) {
    const matiere = PN.matieres[subject];
    if (!matiere) return theme;
    const found = matiere.themes.find((item) => item[0] === theme);
    return found ? found[1] : theme;
  };
})(typeof window !== "undefined" ? window : globalThis);
