(function (root) {
  "use strict";

  const PN = (root.PN = root.PN || {});

  function q(item) { PN.questions.push(item); }
  function carte(item) { PN.cartes.push(item); }

  PN.passages["en-patrol"] = {
    title: "Text — night patrol",
    text: "Last night, two officers on patrol stopped a man near the station. A witness said she had seen him break the shop window and take a phone. The suspect was arrested and taken to the police station. He was placed in custody. The officers seized the phone as evidence and the witness wrote a statement. The case will be sent to the public prosecutor."
  };

  PN.fichesAnglais = [
    {
      id: "vocabulaire",
      title: "Vocabulaire courant et policier",
      intro: "Les corrigés retiennent l’anglais **britannique**. `officer` désigne un policier en général, __pas__ forcément un officier du corps de commandement.",
      sections: [
        {
          kind: "rule",
          title: "Mots de l’enquête",
          list: [
            "==Suspect== : personne soupçonnée. ==Witness== : témoin. ==Victim== : victime.",
            "==Evidence== : preuve (souvent __indénombrable__) → `a piece of evidence`, pas `an evidence`.",
            "==Statement== : déposition. ==Warrant== : mandat. `a ==search warrant==` : mandat de perquisition.",
            "==Custody== : garde à vue → `to be placed in custody`.",
            "`to ==arrest==` : interpeller. ==Fine== : amende. ==Sentence== : **peine** (pas la phrase).",
            "==Prosecutor== / `public prosecutor` : procureur. ==Patrol== : patrouille."
          ]
        },
        {
          kind: "compare",
          title: "Trois vols à ne pas mélanger",
          schema: "vols-anglais",
          list: [
            "==Theft== : vol (prendre le bien d’autrui).",
            "==Robbery== : vol **avec violence ou menace** sur une personne.",
            "==Burglary== : **cambriolage** (entrer dans un lieu pour voler)."
          ]
        },
        {
          kind: "trap",
          title: "Faux amis",
          list: [
            "`==Actually==` = **en fait**, pas « actuellement ». Actuellement → `==currently==`.",
            "`==Eventually==` = **finalement**, pas « éventuellement » → `possibly` / `perhaps`.",
            "`==Sensible==` = **raisonnable**. Sensible (FR) → `==sensitive==`.",
            "`to charge someone` = **inculper**, pas seulement « charger » un véhicule."
          ]
        }
      ],
      retenir: [
        "`theft` / `robbery` / `burglary` · `custody` · `search warrant`",
        "`actually` ≠ actuellement · `sensible` ≠ sensible"
      ]
    },
    {
      id: "grammaire",
      title: "Grammaire",
      intro: "Cinq mécanismes reviennent dans tous les QCM : présent, ==present perfect==, passif, modaux, comparatif.",
      schema: "temps-anglais",
      sections: [
        {
          kind: "rule",
          title: "Temps et voix",
          list: [
            "**Présent simple** : habitude → `He works at the station.` **Be + -ing** : en cours → `He is writing a statement.`",
            "==Present perfect== : `have` + participe, lien avec maintenant → `She has worked here ==since== 2020`.",
            "`==Since==` + point de départ. `==For==` + durée.",
            "**Past simple** : action datée et close → `She worked here in 2020.`",
            "**Passif** : `be` + participe → `The suspect was ==arrested==` (+ `by` pour l’acteur)."
          ]
        },
        {
          kind: "trap",
          title: "Modaux et comparatif",
          schema: "modaux-anglais",
          list: [
            "`==must==` : obligation. `==must not==` : **interdiction**. `==don’t have to==` : simple absence d’obligation.",
            "Comparatif long : `more serious ==than==`. Superlatif : `the most serious`."
          ]
        }
      ],
      retenir: [
        "`since` / `for` · `must not` ≠ `don’t have to` · passif = `be` + participe"
      ]
    },
    {
      id: "conjugaison",
      title: "Temps et concordance",
      intro: "Le choix du temps dit si le fait est **habituel**, **en cours**, **daté**, ou encore relié au présent.",
      sections: [
        {
          kind: "rule",
          title: "Irréguliers utiles",
          list: [
            "`write / wrote / ==written==` · `take / took / taken` · `see / saw / seen` · `break / broke / ==broken==`",
            "`go / went / gone` · `be` : `was/were` · `been`"
          ]
        },
        {
          kind: "trap",
          title: "Hypothèse avec if",
          lead: "On n’écrit __pas__ `if` + `would`.",
          list: [
            "Hypothèse présente : `if` + **prétérit**, résultat `would` + base → `If he ==knew== the address, he would tell us.`"
          ]
        }
      ],
      retenir: [
        "`If he knew, he would tell` · jamais `if he would know`"
      ]
    },
    {
      id: "expressions",
      title: "Expressions courantes",
      intro: "Ces formules se mémorisent **entières**. Elles servent à l’accueil, à la patrouille et au compte rendu.",
      sections: [
        {
          kind: "example",
          title: "Formules à apprendre",
          list: [
            "`==Can I see your ID, please?==` → pièce d’identité",
            "`==You are under arrest.==` → état d’arrestation",
            "`==You have the right to remain silent.==` → droit de garder le silence",
            "`==Please step out of the vehicle.==` → descendre du véhicule",
            "`==I would like to report a theft.==` → déclarer un vol",
            "`Could you say that again, please?` → répéter"
          ]
        }
      ],
      retenir: [
        "`under arrest` · `remain silent` · `step out of the vehicle` · `report a theft`"
      ]
    },
    {
      id: "traduction",
      title: "Traduire",
      intro: "On traduit le **sens** de la situation. « Interpeller » un suspect → le plus souvent `to ==arrest==`. « Garde à vue » → `==custody==`, pas `guard`.",
      sections: [
        {
          kind: "trap",
          title: "Pièges de traduction",
          list: [
            "La **peine** : `the ==sentence==` (dans un jugement). Faux ami avec « phrase ».",
            "Une **amende** : `a ==fine==`. Comme adjectif, `fine` = très bien / fin.",
            "Un **témoin** : `a ==witness==`. `to witness` = être témoin de.",
            "**Actuellement** : `==currently==` / `at the moment`. __Pas__ `actually`."
          ]
        }
      ],
      retenir: [
        "`arrest` / `custody` / `sentence` / `fine` / `currently`"
      ]
    },
    {
      id: "comprehension",
      title: "Compréhension écrite",
      intro: "Le texte court raconte une scène. On repère **qui** fait **quoi**, dans quel ordre, et on refuse toute réponse qui ==ajoute== un fait absent.",
      schema: "comprehension-methode",
      sections: [
        {
          kind: "method",
          title: "Ordre des faits",
          list: [
            "Repérer le sujet de chaque verbe au **passif** : `was arrested`, `was placed`, `will be sent`.",
            "`Who` / `what` / `where` / `when` suffisent pour la plupart des questions.",
            "Un mot inconnu s’éclaire souvent par la __phrase suivante__."
          ]
        }
      ],
      retenir: [
        "Répondre avec le texte · écarter l’info ajoutée"
      ]
    }
  ];

  q({ id: "a01", subject: "anglais", theme: "vocabulaire", difficulty: "facile", type: "qcm", prompt: "Witness se traduit par…", choices: ["un témoin", "un suspect", "une preuve", "une amende"], answer: 0, explanation: "A witness est une personne qui a vu les faits et peut les rapporter. Le suspect est the suspect. La preuve est evidence. L’amende est a fine." });
  q({ id: "a02", subject: "anglais", theme: "vocabulaire", difficulty: "facile", type: "qcm", prompt: "Quel mot désigne un élément de preuve ?", choices: ["evidence", "sentence", "patrol", "fine"], answer: 0, explanation: "Evidence est le mot général pour la preuve. On dit a piece of evidence. Sentence est la peine, patrol la patrouille, fine l’amende." });
  q({ id: "a03", subject: "anglais", theme: "vocabulaire", difficulty: "facile", type: "qcm", prompt: "He was placed in custody. Il a été…", choices: ["placé en garde à vue", "jugé", "condamné à une amende", "nommé chef de patrouille"], answer: 0, explanation: "Police custody correspond à la garde à vue. Le jugement serait tried, la condamnation sentenced, la patrouille patrol." });
  q({ id: "a04", subject: "anglais", theme: "vocabulaire", difficulty: "moyen", type: "qcm", prompt: "Un cambriolage, c’est…", choices: ["a burglary", "a robbery", "a fine", "a warrant"], answer: 0, explanation: "Burglary : s’introduire dans un lieu pour voler. Robbery : vol avec violence sur une personne. Theft : vol sans cette précision. Warrant : un mandat. Fine : une amende." });
  q({ id: "a05", subject: "anglais", theme: "vocabulaire", difficulty: "moyen", type: "qcm", prompt: "Robbery se distingue de theft parce que…", choices: ["il y a violence ou menace contre une personne", "il s’agit seulement d’un oubli", "cela se passe toujours dans une banque", "aucune victime n’est nécessaire"], answer: 0, explanation: "Theft est le vol au sens large. Robbery implique la force ou la menace exercée sur quelqu’un, par exemple un arrachement ou une attaque à main armée. Le lieu n’est pas forcément une banque." });
  q({ id: "a06", subject: "anglais", theme: "vocabulaire", difficulty: "moyen", type: "qcm", prompt: "The judge passed a two-year sentence. Sentence signifie ici…", choices: ["une peine", "une phrase du procès-verbal", "une amende", "un témoin"], answer: 0, explanation: "Dans un jugement, sentence est la peine. Le faux ami avec « phrase » est classique. L’amende serait a fine." });
  q({ id: "a07", subject: "anglais", theme: "vocabulaire", difficulty: "difficile", type: "qcm", prompt: "Actually, the witness was at home. Actually signifie…", choices: ["en fait", "actuellement", "éventuellement", "finalement"], answer: 0, explanation: "Actually = en fait, en réalité. Actuellement se dit currently ou at the moment. Éventuellement se dit possibly. Finalement, au sens de « en fin de compte », est eventually." });
  q({ id: "a08", subject: "anglais", theme: "vocabulaire", difficulty: "difficile", type: "qcm", prompt: "A sensible officer would wait for backup. Sensible signifie…", choices: ["raisonnable", "sensible, facilement blessé", "sensible, perceptible", "urgent"], answer: 0, explanation: "Sensible = qui a du bon sens, raisonnable. Sensitive = sensible, qui réagit fortement. Le faux ami vient de la ressemblance avec le français « sensible »." });
  q({ id: "a09", subject: "anglais", theme: "vocabulaire", difficulty: "moyen", type: "cloze", prompt: "Un mandat de perquisition. Écrivez les deux mots anglais, orthographe britannique ou américaine acceptée.", before: "", after: "", answers: ["a search warrant", "search warrant"], explanation: "Search warrant est le mandat qui autorise la perquisition. Warrant seul est plus vague : le contexte « perquisition » appelle search." });

  q({ id: "a10", subject: "anglais", theme: "grammaire", difficulty: "facile", type: "qcm", prompt: "She ___ at this station since 2020.", choices: ["has worked", "works", "worked", "is working"], answer: 0, explanation: "Since 2020 relie le passé au présent : present perfect, has worked. Worked conviendrait avec une date fermée, par exemple in 2020. Works décrit une habitude, sans since." });
  q({ id: "a11", subject: "anglais", theme: "grammaire", difficulty: "facile", type: "qcm", prompt: "Look, the officer ___ the statement now.", choices: ["is writing", "writes", "wrote", "has written"], answer: 0, explanation: "Now et look signalent une action en cours : présent be + -ing. Writes serait une habitude. Wrote est le prétérit. Has written serait un bilan, pas le déroulement sous les yeux." });
  q({ id: "a12", subject: "anglais", theme: "grammaire", difficulty: "moyen", type: "qcm", prompt: "The suspect ___ by the patrol at 11 p.m.", choices: ["was arrested", "arrested", "was arrest", "has arrest"], answer: 0, explanation: "Le sujet subit l’action : passif, be au prétérit + participe passé. Arrested tout seul ferait du suspect le sujet actif. Was arrest oublie le participe. Has arrest n’est pas une forme." });
  q({ id: "a13", subject: "anglais", theme: "grammaire", difficulty: "moyen", type: "qcm", prompt: "You ___ show your ID, but you ___ shout.", choices: ["must / must not", "don’t have to / must", "must not / must", "have to / don’t have"], answer: 0, explanation: "Must : obligation. Must not : interdiction. Don’t have to signifie seulement qu’il n’y a pas d’obligation, ce qui ne convient pas à « ne crie pas ». La phrase oppose donc une obligation et une interdiction." });
  q({ id: "a14", subject: "anglais", theme: "grammaire", difficulty: "difficile", type: "qcm", prompt: "This case is ___ the previous one.", choices: ["more serious than", "more serious that", "seriouser than", "the more serious"], answer: 0, explanation: "Serious est un adjectif long : more serious than. Seriouser n’existe pas. That ne remplace pas than dans le comparatif. The more serious annoncerait un superlatif incomplet." });
  q({ id: "a15", subject: "anglais", theme: "grammaire", difficulty: "moyen", type: "cloze", prompt: "Complétez avec since ou for.", before: "She has been on patrol ", after: " two hours.", answers: ["for"], explanation: "For introduit une durée : for two hours. Since introduirait un point de départ : since 6 o’clock, since Monday." });

  q({ id: "a16", subject: "anglais", theme: "conjugaison", difficulty: "facile", type: "qcm", prompt: "Yesterday the witness ___ the man break the window.", choices: ["saw", "seen", "see", "sees"], answer: 0, explanation: "Yesterday appelle le past simple : saw. Seen est le participe, qui a besoin d’un auxiliaire : has seen. See est la base verbale." });
  q({ id: "a17", subject: "anglais", theme: "conjugaison", difficulty: "moyen", type: "qcm", prompt: "If he ___ the address, he would tell us.", choices: ["knew", "knows", "would know", "has known"], answer: 0, explanation: "Hypothèse sur le présent : if + past simple, résultat en would + verbe. On n’écrit pas if he would know. Knows serait un réel au présent, sans would dans la principale." });
  q({ id: "a18", subject: "anglais", theme: "conjugaison", difficulty: "moyen", type: "cloze", prompt: "Participe passé de break.", before: "The window was ", after: " during the night.", answers: ["broken"], explanation: "Passif : was + participe passé. Break, broke, broken. Broke est le prétérit simple, pas le participe." });
  q({ id: "a19", subject: "anglais", theme: "conjugaison", difficulty: "difficile", type: "qcm", prompt: "By the time the patrol arrived, the suspect ___.", choices: ["had left", "has left", "leaves", "is leaving"], answer: 0, explanation: "Le départ est antérieur à une action passée, arrived. On emploie le past perfect : had left. Has left rattacherait le départ au présent. Leaves est un présent d’habitude." });
  q({ id: "a20", subject: "anglais", theme: "conjugaison", difficulty: "difficile", type: "cloze", prompt: "Prétérit de write, à la troisième personne.", before: "The witness ", after: " her name at the bottom.", answers: ["wrote"], explanation: "Write est irrégulier : write, wrote, written. Le prétérit ne prend pas -ed. Written servirait avec have ou au passif." });

  q({ id: "a21", subject: "anglais", theme: "expressions", difficulty: "facile", type: "qcm", prompt: "« Can I see your ID, please? » sert à…", choices: ["demander une pièce d’identité", "annoncer une amende", "clore une garde à vue", "demander le chemin"], answer: 0, explanation: "ID est l’abréviation de identification. La formule demande poliment la pièce d’identité. Une amende se dirait fine, la garde à vue custody." });
  q({ id: "a22", subject: "anglais", theme: "expressions", difficulty: "facile", type: "qcm", prompt: "You are under arrest signifie…", choices: ["Vous êtes en état d’arrestation.", "Vous êtes libre.", "Vous êtes témoin.", "Vous êtes en retard."], answer: 0, explanation: "Under arrest annonce l’arrestation. La formule suivante, souvent associée, est You have the right to remain silent : vous avez le droit de garder le silence." });
  q({ id: "a23", subject: "anglais", theme: "expressions", difficulty: "moyen", type: "qcm", prompt: "I would like to report a theft. La personne veut…", choices: ["déclarer un vol", "payer une amende", "devenir policier", "lire un jugement"], answer: 0, explanation: "To report, ici, c’est signaler à la police. A theft est un vol. La formule est celle d’une victime ou d’un témoin à l’accueil." });
  q({ id: "a24", subject: "anglais", theme: "expressions", difficulty: "moyen", type: "cloze", prompt: "Traduisez le verbe de « Veuillez descendre du véhicule », à l’impératif poli déjà amorcé.", before: "Please ", after: " out of the vehicle.", answers: ["step", "get"], explanation: "Please step out of the vehicle, ou please get out of the vehicle. Les deux verbes conviennent devant out of. Step out of est la formule la plus courante en contrôle routier." });

  q({ id: "a25", subject: "anglais", theme: "traduction", difficulty: "facile", type: "qcm", prompt: "« Le témoin a fait une déposition. »", choices: ["The witness gave a statement.", "The witness gave a sentence.", "The suspect gave a fine.", "The prosecutor gave a patrol."], answer: 0, explanation: "Witness : témoin. Statement : déposition. Sentence serait une peine ou une phrase. Fine : une amende. Les autres sujets ne correspondent pas à la phrase française." });
  q({ id: "a26", subject: "anglais", theme: "traduction", difficulty: "moyen", type: "qcm", prompt: "« Le suspect a été interpellé près de la gare. »", choices: ["The suspect was arrested near the station.", "The suspect was judged near the station.", "The witness arrested the station.", "The suspect has custody the station."], answer: 0, explanation: "Dans un compte rendu, interpeller un suspect se rend par arrest, au passif si l’on ne nomme pas celui qui agit. Near the station : près de la gare. Judged serait « jugé », ce que la phrase ne dit pas." });
  q({ id: "a27", subject: "anglais", theme: "traduction", difficulty: "moyen", type: "qcm", prompt: "« Actuellement, il est en patrouille. »", choices: ["He is currently on patrol.", "He is actually on patrol.", "He is eventually on patrol.", "He is sensibly on patrol."], answer: 0, explanation: "Actuellement = currently, ou at the moment. Actually = en fait. Eventually = finalement. Sensibly = de façon raisonnable. Les trois faux amis changent le sens." });
  q({ id: "a28", subject: "anglais", theme: "traduction", difficulty: "difficile", type: "cloze", prompt: "Traduisez « une amende » par le nom anglais, avec l’article indéfini.", before: "He had to pay ", after: ".", answers: ["a fine"], explanation: "A fine est une amende. Fine sans article serait l’adjectif « très bien » dans un autre contexte. Sentence serait une peine, plus large que l’amende." });
  q({ id: "a29", subject: "anglais", theme: "traduction", difficulty: "difficile", type: "qcm", prompt: "« Ils ont saisi le téléphone comme pièce à conviction. »", choices: ["They seized the phone as evidence.", "They seized the phone as a sentence.", "They charged the phone as a witness.", "They fined the phone as custody."], answer: 0, explanation: "To seize : saisir. As evidence : comme élément de preuve. Charge serait inculper une personne. Fine serait verbaliser. Custody serait la garde à vue." });

  q({ id: "a30", subject: "anglais", theme: "comprehension", difficulty: "facile", type: "qcm", passage: "en-patrol", prompt: "Where was the man stopped?", choices: ["Near the station", "Inside the shop", "At the prosecutor’s office", "In custody, before the patrol"], answer: 0, explanation: "La première phrase dit : two officers on patrol stopped a man near the station. Le magasin est le lieu du vol, pas celui du contrôle. Le procureur n’intervient qu’à la fin, pour la transmission du dossier." });
  q({ id: "a31", subject: "anglais", theme: "comprehension", difficulty: "facile", type: "qcm", passage: "en-patrol", prompt: "What did the witness see?", choices: ["The man break the shop window and take a phone", "The officers write the statement", "The prosecutor arrive", "A burglary in a house"], answer: 0, explanation: "Le texte dit : she had seen him break the shop window and take a phone. La déposition est écrite ensuite. Il n’est pas question d’une maison : c’est une vitrine de magasin." });
  q({ id: "a32", subject: "anglais", theme: "comprehension", difficulty: "moyen", type: "qcm", passage: "en-patrol", prompt: "What was seized as evidence?", choices: ["The phone", "The shop window", "The statement", "The patrol car"], answer: 0, explanation: "The officers seized the phone as evidence. La vitre a été brisée, elle n’est pas saisie. Le statement est la déposition écrite par le témoin, distincte de la saisie." });
  q({ id: "a33", subject: "anglais", theme: "comprehension", difficulty: "moyen", type: "qcm", passage: "en-patrol", prompt: "What will happen to the case?", choices: ["It will be sent to the public prosecutor.", "It will be closed without a report.", "The witness will judge it.", "The suspect will leave with the phone."], answer: 0, explanation: "La dernière phrase dit : The case will be sent to the public prosecutor. Rien n’indique un classement sans suite, ni que le témoin juge, ni que le téléphone est rendu." });
  q({ id: "a34", subject: "anglais", theme: "comprehension", difficulty: "difficile", type: "qcm", passage: "en-patrol", prompt: "Who wrote the statement?", choices: ["The witness", "The public prosecutor", "The suspect", "The shop window"], answer: 0, explanation: "Le texte précise : the witness wrote a statement. Les policiers, eux, saisissent le téléphone. Le procureur reçoit le dossier ensuite. Le suspect est placé en garde à vue, il n’est pas dit qu’il rédige la déposition." });

  [
    ["ce01", "Vocabulaire", "witness", "un témoin", "To witness signifie « être témoin de ». A witness est la personne."],
    ["ce02", "Vocabulaire", "evidence", "un élément de preuve", "Mot le plus souvent indénombrable : a piece of evidence, pas « an evidence »."],
    ["ce03", "Vocabulaire", "custody", "la garde à vue", "To be placed in custody. Ne pas traduire par « garde » au sens de gardien."],
    ["ce04", "Vocabulaire", "warrant", "un mandat", "A search warrant : un mandat de perquisition."],
    ["ce05", "Vocabulaire", "statement", "une déposition", "The witness gave a statement."],
    ["ce06", "Vocabulaire", "fine", "une amende", "Comme adjectif, fine veut dire « bien » ou « fin ». Comme nom, c’est l’amende."],
    ["ce07", "Vocabulaire", "sentence", "une peine", "Dans un jugement. Le faux ami avec « phrase » est à écarter dès que le contexte est pénal."],
    ["ce08", "Vocabulaire", "burglary / robbery / theft", "cambriolage / vol avec violence / vol", "Burglary : entrer pour voler. Robbery : violence sur une personne. Theft : le vol en général."],
    ["ce09", "Vocabulaire", "prosecutor", "le procureur", "Public prosecutor dans un compte rendu. Ce n’est pas le juge, the judge."],
    ["ce10", "Faux ami", "actually", "en fait", "Actuellement se dit currently. Eventually signifie finalement."],
    ["ce11", "Faux ami", "sensible", "raisonnable", "Sensitive signifie sensible. A sensible decision est une décision de bon sens."],
    ["ce12", "Grammaire", "since / for", "depuis un moment précis / pendant une durée", "Since 2020. For two hours. Les deux s’emploient avec le present perfect."],
    ["ce13", "Grammaire", "must not / don’t have to", "interdiction / absence d’obligation", "You must not park here : c’est interdit. You don’t have to come : tu n’es pas obligé."],
    ["ce14", "Temps", "If he knew, he would tell.", "Hypothèse : if + prétérit, would + verbe.", "On n’écrit pas if + would."],
    ["ce15", "Expression", "You are under arrest.", "Vous êtes en état d’arrestation.", "You have the right to remain silent : vous avez le droit de garder le silence."],
    ["ce16", "Expression", "Please step out of the vehicle.", "Veuillez descendre du véhicule.", "Formule de contrôle routier."],
    ["ce17", "Traduction", "The suspect was arrested.", "Le suspect a été interpellé.", "Passif : be au prétérit + participe passé."],
    ["ce18", "Traduction", "currently", "actuellement", "Ne pas employer actually, qui veut dire « en fait »."]
  ].forEach(function (row) {
    carte({ id: row[0], deck: "anglais", tag: row[1], front: row[2], back: row[3], explain: row[4] });
  });
})(typeof window !== "undefined" ? window : globalThis);
