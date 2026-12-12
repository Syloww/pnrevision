(function (root) {
  "use strict";

  const PN = (root.PN = root.PN || {});

  PN.corpsTextes = [
    {
      id: "cea",
      title: "Encadrement et d’application",
      text: "Trois grades : gardien de la paix, brigadier-chef et major. C’est le corps du concours de gardien de la paix, souvent appelé corps des gradés et gardiens. Ces policiers sont au contact du public : aide, prévention, constatation des infractions, en voie publique, en enquête, en renseignement, en intervention ou en maintien de l’ordre."
    },
    {
      id: "cc",
      title: "Commandement",
      text: "Trois grades : capitaine, commandant et commandant divisionnaire. Le corps est celui des officiers. Pendant quatre ans après la titularisation, le capitaine porte l’appellation de lieutenant : ce n’est pas un grade de plus. Les officiers commandent au quotidien, secondent ou suppléent les commissaires et encadrent le corps d’encadrement et d’application."
    },
    {
      id: "ccd",
      title: "Conception et de direction",
      text: "Trois grades : commissaire, commissaire divisionnaire et commissaire général. Les commissaires dirigent les services et en ont la responsabilité opérationnelle et organique. Ils ont autorité sur les personnels affectés. Le commissaire général est le grade le plus élevé. Au-dessus se trouvent des emplois de direction, qui ne sont pas des grades."
    }
  ];

  PN.reperes = [
    {
      tone: "",
      title: "Police scientifique, hors hiérarchie active",
      text: "Deux corps distincts des trois corps actifs travaillent au service national de police scientifique. Les ingénieurs : ingénieur, ingénieur principal, ingénieur en chef. Les techniciens : technicien, technicien principal, technicien en chef. Ils ne s’intercalent pas entre le gardien et le commissaire."
    },
    {
      tone: "alert",
      title: "Grade, échelon, appellation, emploi",
      text: "Le grade place dans le corps. L’échelon fait avancer dans le même grade, en principe à l’ancienneté. Une appellation change le titre ou le galon sans créer un grade. Un emploi de direction ou fonctionnel est une fonction, pourvue par détachement : elle ne s’ajoute pas à la liste des grades."
    },
    {
      tone: "alert",
      title: "Le brigadier n’existe plus",
      text: "Le décret n° 2023-676 a supprimé le grade de brigadier le 1er août 2023. L’ordre du corps d’encadrement et d’application est : gardien de la paix, brigadier-chef, major. Au titre des années 2024, 2025 et 2026, les promotions de gardien à brigadier-chef sont suspendues. Elles reprennent à compter de 2027. Jusqu’au 31 décembre 2028, le grade de brigadier-chef comprend encore une classe normale et une classe supérieure."
    },
    {
      tone: "",
      title: "Réserve opérationnelle",
      text: "Elle comprend quatre catégories : policier adjoint réserviste ; gardien de la paix, brigadier-chef et major réservistes ; capitaine et commandant réservistes ; commissaire et commissaire divisionnaire réservistes. Les brigadiers-chefs et majors réservistes sont les gradés réservistes."
    }
  ];

  PN.grades = [
    {
      id: "cadet",
      order: 10,
      group: "hors",
      kind: "contractuel",
      name: "Cadet de la République",
      corps: "Hors des trois corps actifs",
      corpsShort: "Contrat",
      appellation: "Cadet",
      insignia: { style: "lezarde", count: 0 },
      insigniaText: "Pas de galon de grade : coiffe ou calot « Cadet » et écusson des cadets.",
      summary: "Scolarité en alternance entre un lycée, une structure de formation et un service de police. Le cadet est formé comme policier adjoint et préparé à un concours spécifique de gardien de la paix.",
      duties: [
        "En fin de scolarité, il devient policier adjoint.",
        "Ce n’est ni un grade ni un fonctionnaire titulaire."
      ],
      position: "Avant l’entrée dans le corps d’encadrement et d’application."
    },
    {
      id: "pa",
      order: 20,
      group: "hors",
      kind: "contractuel",
      name: "Policier adjoint",
      corps: "Contractuel de droit public",
      corpsShort: "PA",
      appellation: "Adjoint",
      insignia: { style: "lezarde", count: 0 },
      insigniaText: "Les anciens adjoints de sécurité portaient un fond bleu sans galon. Le policier adjoint n’a pas un galon de gradé.",
      summary: "Il assiste les fonctionnaires dans la prévention, la surveillance générale et l’aide aux victimes. Il accueille le public, patrouille et contribue à la sécurité.",
      duties: [
        "Il peut être encadré par un gardien de la paix.",
        "Au pénal, il est agent de police judiciaire adjoint (article 21, 1° ter, du code de procédure pénale), pas officier de police judiciaire."
      ],
      position: "Contractuel. Il n’entre pas dans l’ordre des grades des corps actifs.",
      watch: "Ne pas le confondre avec un gardien de la paix stagiaire, qui est déjà dans le corps."
    },
    {
      id: "gpx-eleve",
      order: 30,
      group: "cea",
      kind: "echelon",
      name: "Élève gardien de la paix",
      corps: "Corps d’encadrement et d’application",
      corpsShort: "CEA",
      appellation: "Élève gardien",
      insignia: { style: "lezarde", count: 0 },
      insigniaText: "Fond bleu police, sans galon.",
      summary: "Échelon de formation du grade de gardien de la paix, pendant la scolarité initiale.",
      duties: [
        "Le grade de gardien de la paix comporte un échelon d’élève, un échelon de stagiaire et treize échelons."
      ],
      position: "Échelon du grade de gardien, pas un grade distinct.",
      watch: "L’avancement d’échelon, plus tard, se fera à l’ancienneté. L’avancement de grade, lui, passe par un examen ou une promotion au choix."
    },
    {
      id: "gpx-stagiaire",
      order: 40,
      group: "cea",
      kind: "echelon",
      name: "Gardien de la paix stagiaire",
      corps: "Corps d’encadrement et d’application",
      corpsShort: "CEA",
      appellation: "Gardien",
      insignia: { style: "lezarde", count: 1 },
      insigniaText: "Un galon lézarde argenté de 8 mm.",
      summary: "Échelon de stage, entre la fin de l’école et la titularisation.",
      duties: [
        "Le stagiaire participe déjà aux missions des services actifs.",
        "Titulaires et stagiaires qui ne sont pas officiers de police judiciaire sont agents de police judiciaire (article 20 du code de procédure pénale), s’ils sont affectés à un emploi qui comporte cet exercice."
      ],
      position: "Échelon du grade de gardien de la paix."
    },
    {
      id: "gpx",
      order: 50,
      rank: 1,
      group: "cea",
      kind: "grade",
      name: "Gardien de la paix",
      corps: "Corps d’encadrement et d’application",
      corpsShort: "CEA",
      appellation: "Gardien",
      insignia: { style: "lezarde", count: 2 },
      insigniaText: "Galon lézarde double argenté : deux bandes de 8 mm séparées de 2 mm.",
      summary: "Grade de recrutement du corps. Le gardien porte aide et assistance, prévient la délinquance et constate les infractions, en tenue ou en civil selon le service.",
      duties: [
        "Voie publique, enquête, renseignement, intervention, maintien de l’ordre.",
        "Il peut encadrer des policiers adjoints.",
        "Il peut être désigné officier de police judiciaire, après commission, arrêté conjoint et habilitation du procureur général. Sans cette habilitation, il reste agent de police judiciaire."
      ],
      position: "Premier grade du CEA, et grade le moins élevé de la hiérarchie active.",
      watch: "À partir du 6e échelon, l’usage reconnaît l’appellation et le galon de sous-brigadier. Ce n’est toujours pas un autre grade."
    },
    {
      id: "sous-brigadier",
      order: 60,
      group: "cea",
      kind: "appellation",
      name: "Sous-brigadier",
      corps: "Corps d’encadrement et d’application",
      corpsShort: "CEA",
      appellation: "Sous-brigadier",
      insignia: { style: "lezarde", count: 3 },
      insigniaText: "Galon lézarde triple argenté : trois bandes de 8 mm.",
      summary: "Appellation portée par le gardien de la paix à partir du 6e échelon, pour marquer l’ancienneté. L’arrêté du 9 décembre 2019 sur les insignes en tient compte.",
      duties: [
        "Le fonctionnaire reste gardien de la paix.",
        "Il ne faut pas le placer entre le gardien et le brigadier-chef dans l’ordre des grades."
      ],
      position: "Appellation à l’intérieur du grade de gardien de la paix.",
      watch: "Le grade de sous-brigadier a été mis en extinction en 1995. Seuls le titre d’usage et le galon demeurent."
    },
    {
      id: "bch",
      order: 70,
      rank: 2,
      group: "cea",
      kind: "grade",
      name: "Brigadier-chef de police",
      corps: "Corps d’encadrement et d’application",
      corpsShort: "CEA",
      appellation: "Brigadier-chef",
      insignia: { style: "galons", count: 1, redStripe: true, metal: "argent" },
      insigniaText: "Un galon argenté de 10 mm traversé par une raie rouge d’1 mm.",
      summary: "Deuxième grade du corps. Avec le major, il encadre les gardiens de la paix, les policiers adjoints et les membres de la réserve opérationnelle.",
      duties: [
        "Fonctions d’encadrement en brigade, en unité ou en enquête.",
        "L’accès reprend, à compter de 2027, soit au choix pour des gardiens déjà habilités officiers de police judiciaire sur un poste d’enquête, soit par la voie classique après une ancienneté fixée par le statut."
      ],
      position: "Deuxième grade du CEA.",
      watch: "L’ancien brigadier portait le même galon, mais en or. Ce grade a disparu le 1er août 2023 ; ses titulaires ont été reclassés brigadiers-chefs."
    },
    {
      id: "major",
      order: 80,
      rank: 3,
      group: "cea",
      kind: "grade",
      name: "Major de police",
      corps: "Corps d’encadrement et d’application",
      corpsShort: "CEA",
      appellation: "Major",
      insignia: { style: "galons", count: 1, redStripe: true, soutache: true, metal: "argent" },
      insigniaText: "Même galon argenté à raie rouge que le brigadier-chef, plus une soutache de 2 mm placée à 4 mm au-dessus.",
      summary: "Grade le plus élevé du corps d’encadrement et d’application. Le major encadre, forme, peut diriger une brigade ou une unité spécialisée, être chef de groupe en enquête ou adjoint d’un officier.",
      duties: [
        "Il est accessible par la promotion interne.",
        "Le grade compte six échelons. Un échelon exceptionnel, signalé par un losange au contour or, est en voie d’extinction depuis le 1er janvier 2024."
      ],
      position: "Sommet des grades du CEA.",
      watch: "Le responsable d’unité locale de police est un emploi fonctionnel tenu par un major, pas un dixième grade. Son insigne ajoute un losange au contour blanc."
    },
    {
      id: "rulp",
      order: 90,
      group: "cea",
      kind: "emploi",
      name: "Responsable d’unité locale de police",
      corps: "Emploi fonctionnel du CEA",
      corpsShort: "RULP",
      appellation: "Major",
      insignia: { style: "galons", count: 1, redStripe: true, soutache: true, metal: "argent" },
      insigniaText: "Même galon que le major. L’emploi ajoute un losange au contour blanc, qui n’est pas une pointe de diamant d’officier.",
      summary: "Emploi fonctionnel, créé pour confier à un membre du CEA la responsabilité d’une unité locale. C’est un sommet de parcours, pas un grade supplémentaire.",
      duties: [
        "L’appellation reste celle de major.",
        "Ne pas l’insérer dans la liste gardien, brigadier-chef, major."
      ],
      position: "Emploi, après le grade de major."
    },
    {
      id: "eleve-off",
      order: 100,
      group: "cc",
      kind: "echelon",
      name: "Élève officier de police",
      corps: "Corps de commandement",
      corpsShort: "CC",
      appellation: "Élève officier",
      insignia: { style: "alpha" },
      insigniaText: "Fond bleu police avec le galon dit Alpha, en fil argenté. Ce n’est pas encore un galon de capitaine.",
      summary: "Formation initiale des officiers. Le grade statutaire de sortie est celui de capitaine.",
      duties: [
        "L’appellation réglementaire du stagiaire, ensuite, est officier de police stagiaire, pas lieutenant stagiaire."
      ],
      position: "Formation du corps de commandement."
    },
    {
      id: "off-stagiaire",
      order: 110,
      group: "cc",
      kind: "echelon",
      name: "Officier de police stagiaire",
      corps: "Corps de commandement",
      corpsShort: "CC",
      appellation: "Officier stagiaire",
      insignia: { style: "galons", count: 1, metal: "argent" },
      insigniaText: "Un galon argenté de 10 mm.",
      summary: "Stage avant titularisation dans le grade de capitaine.",
      duties: [
        "Les officiers ont vocation à la qualité d’officier de police judiciaire. L’exercice effectif suppose une affectation adaptée et l’habilitation du procureur général."
      ],
      position: "Avant la titularisation comme capitaine."
    },
    {
      id: "lieutenant",
      order: 120,
      group: "cc",
      kind: "appellation",
      name: "Lieutenant",
      corps: "Corps de commandement",
      corpsShort: "CC",
      appellation: "Lieutenant",
      insignia: { style: "galons", count: 2, metal: "argent" },
      insigniaText: "Deux galons argentés de 10 mm, espacés de 2 mm.",
      summary: "Appellation du capitaine pendant les quatre années qui suivent la titularisation. Le grade reste capitaine de police.",
      duties: [
        "Même corps, même grade : seul le titre et le nombre de galons changent au bout de quatre ans.",
        "Compter un grade « lieutenant » puis un grade « capitaine » est une erreur."
      ],
      position: "Appellation du premier grade du corps de commandement.",
      watch: "Avant 2005, lieutenant était un grade. Ce n’est plus le cas."
    },
    {
      id: "capitaine",
      order: 130,
      rank: 4,
      group: "cc",
      kind: "grade",
      name: "Capitaine de police",
      corps: "Corps de commandement",
      corpsShort: "CC",
      appellation: "Capitaine",
      insignia: { style: "galons", count: 3, metal: "argent" },
      insigniaText: "Trois galons argentés de 8 mm, après les quatre années d’appellation « lieutenant ».",
      summary: "Premier des trois grades d’officier. Le capitaine commande des effectifs du CEA et peut seconder un commissaire.",
      duties: [
        "Les officiers assurent le commandement opérationnel et une expertise en matière de police.",
        "Ils peuvent être chargés de missions d’information et de surveillance."
      ],
      position: "Premier grade du corps de commandement.",
      watch: "Les galons d’officier sont argentés ou blancs, pas dorés. Le fond des CRS est d’un bleu plus clair, avec le flambeau."
    },
    {
      id: "commandant",
      order: 140,
      rank: 5,
      group: "cc",
      kind: "grade",
      name: "Commandant de police",
      corps: "Corps de commandement",
      corpsShort: "CC",
      appellation: "Commandant",
      insignia: { style: "galons", count: 4, wideGapBeforeLast: true, metal: "argent" },
      insigniaText: "Quatre galons argentés de 7 mm. Les espacements sont de 2 mm, sauf un espacement de 4 mm.",
      summary: "Deuxième grade du corps de commandement. Le niveau de responsabilité est plus élevé, dans le même type de fonctions : commandement, expertise, suppléance du commissaire.",
      duties: [
        "Il ne faut pas lui attribuer un cinquième galon : ce signe n’appartient pas à ce grade."
      ],
      position: "Deuxième grade du corps de commandement."
    },
    {
      id: "cmdt-div",
      order: 150,
      rank: 6,
      group: "cc",
      kind: "grade",
      name: "Commandant divisionnaire",
      corps: "Corps de commandement",
      corpsShort: "CC",
      appellation: "Commandant",
      insignia: { style: "galons", count: 4, wideGapBeforeLast: true, diamond: "or", topCord: true, metal: "argent" },
      insigniaText: "Les quatre galons du commandant, un cordon sur le haut du manchon et une pointe de diamant or.",
      summary: "Troisième et dernier grade du corps de commandement.",
      duties: [
        "L’appellation usuelle reste commandant.",
        "Le diamant or distingue ce grade du commandant « simple »."
      ],
      position: "Grade le plus élevé du corps de commandement.",
      watch: "Le commandant divisionnaire fonctionnel est un emploi, pas ce grade. Son diamant est argenté, pas or."
    },
    {
      id: "cmdt-fonc",
      order: 160,
      group: "cc",
      kind: "emploi",
      name: "Commandant divisionnaire fonctionnel",
      corps: "Emploi du corps de commandement",
      corpsShort: "CC",
      appellation: "Commandant",
      insignia: { style: "galons", count: 4, wideGapBeforeLast: true, diamond: "argent", topCord: true, metal: "argent" },
      insigniaText: "Quatre galons argentés et une pointe de diamant argent.",
      summary: "Emploi fonctionnel, distinct du grade de commandant divisionnaire. On y est nommé par détachement.",
      duties: [
        "Il ne s’ajoute pas aux trois grades du corps : capitaine, commandant, commandant divisionnaire."
      ],
      position: "Emploi, pas un grade."
    },
    {
      id: "com-eleve",
      order: 170,
      group: "ccd",
      kind: "echelon",
      name: "Élève et stagiaire commissaire",
      corps: "Corps de conception et de direction",
      corpsShort: "CCD",
      appellation: "Élève commissaire",
      insignia: { style: "chene", leaves: 3, acorns: 0, metal: "or" },
      insigniaText: "Branche de trois feuilles de chêne, sans cordon autour du manchon.",
      summary: "Formation des commissaires, avant titularisation dans le premier grade du corps.",
      duties: [
        "L’insigne des commissaires est une branche de chêne, pas des étoiles."
      ],
      position: "Scolarité du corps de conception et de direction."
    },
    {
      id: "commissaire",
      order: 180,
      rank: 7,
      group: "ccd",
      kind: "grade",
      name: "Commissaire de police",
      corps: "Corps de conception et de direction",
      corpsShort: "CCD",
      appellation: "Commissaire",
      insignia: { style: "chene", leaves: 5, acorns: 1, metal: "or" },
      insigniaText: "Cordon et branche de cinq feuilles de chêne avec un gland.",
      summary: "Premier grade du corps. Le commissaire élabore et met en œuvre les doctrines d’emploi, dirige un service — commissariat, police judiciaire, renseignement, école — et a autorité sur les personnels qui y sont affectés.",
      duties: [
        "Il participe à la conception, à la réalisation et à l’évaluation des programmes de prévention et de lutte contre la délinquance.",
        "Les commissaires ont la qualité d’officier de police judiciaire. L’exercice effectif dépend de l’emploi et de l’habilitation."
      ],
      position: "Premier grade du corps de conception et de direction."
    },
    {
      id: "divisionnaire",
      order: 190,
      rank: 8,
      group: "ccd",
      kind: "grade",
      name: "Commissaire divisionnaire",
      corps: "Corps de conception et de direction",
      corpsShort: "CCD",
      appellation: "Commissaire divisionnaire",
      insignia: { style: "chene", leaves: 7, acorns: 2, sideBars: 2, metal: "or" },
      insigniaText: "Branche de sept feuilles de chêne, deux glands et deux barrettes verticales.",
      summary: "Deuxième grade du corps de direction. Les responsabilités de direction de service sont du même ordre, à un rang hiérarchique supérieur.",
      duties: [
        "Un commissaire divisionnaire peut être détaché dans un emploi de contrôleur général lorsqu’il remplit les conditions du statut, notamment un échelon et une mobilité."
      ],
      position: "Deuxième grade du corps de conception et de direction."
    },
    {
      id: "general",
      order: 200,
      rank: 9,
      group: "ccd",
      kind: "grade",
      name: "Commissaire général",
      corps: "Corps de conception et de direction",
      corpsShort: "CCD",
      appellation: "Commissaire général",
      insignia: { style: "chene", leaves: 9, acorns: 3, diamonds: 2, diamondMetal: "or", metal: "or" },
      insigniaText: "Deux pointes de diamant or, branche de neuf feuilles de chêne et trois glands.",
      summary: "Grade le plus élevé de la police nationale depuis 2016. Au-delà, il n’y a plus de grade, seulement des emplois.",
      duties: [
        "Direction des services les plus importants et participation à la doctrine.",
        "Ne pas le placer sous le contrôleur général dans la liste des grades : le contrôleur général n’est pas un grade."
      ],
      position: "Neuvième et dernier grade, du gardien au commissaire général.",
      watch: "L’appellation « général » s’entend, mais le grade s’énonce commissaire général."
    },
    {
      id: "controleur",
      order: 210,
      group: "emploi",
      kind: "emploi",
      name: "Contrôleur général",
      corps: "Emploi supérieur de direction",
      corpsShort: "Emploi",
      appellation: "Contrôleur général",
      insignia: { style: "chene", leaves: 9, acorns: 3, diamonds: 2, diamondMetal: "argent", metal: "argent" },
      insigniaText: "Deux pointes de diamant argent et branche de neuf feuilles de chêne. Le métal argenté le distingue du commissaire général, dont les diamants sont or.",
      summary: "Emploi pourvu par détachement, à la décision du ministre de l’Intérieur. Ce n’est pas un grade du corps.",
      duties: [
        "Peuvent y être nommés, notamment, des commissaires divisionnaires ayant atteint le 5e échelon et satisfait à l’obligation de mobilité, ainsi que des commissaires généraux.",
        "Après un an dans l’emploi, le contrôleur général peut accéder à l’emploi d’inspecteur général, puis à celui de directeur des services actifs."
      ],
      position: "Premier des emplois de direction, au-dessus des grades."
    },
    {
      id: "inspecteur",
      order: 220,
      group: "emploi",
      kind: "emploi",
      name: "Inspecteur général",
      corps: "Emploi supérieur de direction",
      corpsShort: "Emploi",
      appellation: "Inspecteur général",
      insignia: { style: "chene", leaves: 9, acorns: 3, diamonds: 3, diamondMetal: "argent", metal: "argent" },
      insigniaText: "Trois pointes de diamant argent et branche de neuf feuilles de chêne.",
      summary: "Emploi supérieur, distinct de l’inspection générale de la police nationale, qui est un service.",
      duties: [
        "La nomination est prononcée pour trois ans au plus, renouvelable dans la limite de six ans sur le même emploi."
      ],
      position: "Emploi, au-dessus du contrôleur général.",
      watch: "« Inspecteur général » comme emploi et « inspection générale » comme direction de contrôle ne sont pas la même chose."
    },
    {
      id: "dsa",
      order: 230,
      group: "emploi",
      kind: "emploi",
      name: "Directeur des services actifs",
      corps: "Emploi supérieur de direction",
      corpsShort: "Emploi",
      appellation: "Directeur",
      insignia: { style: "chene", leaves: 9, acorns: 3, diamonds: 4, diamondMetal: "argent", metal: "argent" },
      insigniaText: "Quatre pointes de diamant argent et branche de neuf feuilles de chêne.",
      summary: "Emploi de direction d’une grande direction ou d’un grand service. Le directeur général adjoint de la police nationale est un directeur des services actifs.",
      duties: [
        "On s’adresse à lui par « monsieur le directeur » ou « madame la directrice ».",
        "Ce titre ne se confond pas avec le grade de commissaire général."
      ],
      position: "Emploi de direction."
    },
    {
      id: "dgpn",
      order: 240,
      group: "emploi",
      kind: "emploi",
      name: "Directeur général de la police nationale",
      corps: "Emploi à la décision du gouvernement",
      corpsShort: "DGPN",
      appellation: "Directeur général",
      insignia: { style: "chene", leaves: 9, acorns: 3, diamonds: 5, diamondMetal: "argent", metal: "argent" },
      insigniaText: "Cinq pointes de diamant argent et branche de neuf feuilles de chêne.",
      summary: "Il commande les directions et services de la police nationale, sous l’autorité du ministre de l’Intérieur. Il est nommé en conseil des ministres.",
      duties: [
        "La police judiciaire qu’exercent les services reste encadrée par le code de procédure pénale : le directeur général n’est pas le supérieur du procureur.",
        "Le préfet de police de Paris n’est pas ce directeur général, et n’est pas un grade de la police nationale."
      ],
      position: "Tête de l’institution. Emploi, pas un grade."
    }
  ];

  PN.kindLabel = function kindLabel(kind) {
    if (kind === "grade") return "Grade";
    if (kind === "echelon") return "Échelon";
    if (kind === "appellation") return "Appellation";
    if (kind === "emploi") return "Emploi";
    return "Contrat";
  };
})(typeof window !== "undefined" ? window : globalThis);
