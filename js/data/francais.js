(function (root) {
  "use strict";

  const PN = (root.PN = root.PN || {});

  function q(item) { PN.questions.push(item); }
  function carte(item) { PN.cartes.push(item); }

  PN.passages["fr-service"] = {
    title: "Texte — une après-midi de service",
    text: "Le brigadier-chef Morel prend son service à 13 heures. Une habitante vient signaler un vol commis dans la nuit : l’auteur a forcé la fenêtre de la cuisine et emporté un ordinateur. Le brigadier-chef recueille sa déclaration, dresse procès-verbal et transmet la procédure à l’officier de police judiciaire de permanence, qui décidera de la suite. En fin d’après-midi, une patrouille raccompagne un enfant trouvé seul sur la voie publique. Le gardien qui l’accompagne rappelle que l’assistance aux personnes fait partie du service, avec la prévention et la constatation des infractions."
  };

  PN.passages["fr-note"] = {
    title: "Texte — une note de service",
    text: "La note affichée en salle de briefing demande aux équipages de relever, avant 18 heures, les véhicules stationnés sur le passage protégé de l’avenue Jean-Jaurès. Elle précise que les verbalisations concernent seulement ce stationnement, et non les contrôles d’identité. Le major Leroy en assure le suivi. Les équipages doivent lui rendre compte à la fin de la vacation, même s’ils n’ont dressé aucun procès-verbal."
  };

  PN.fichesFrancais = [
    {
      id: "orthographe",
      title: "Orthographe",
      intro: "Le concours sanctionne les graphies que l’on confond en écrivant vite : doubles consonnes, accents, et mots qui n’ont pas la forme de leur faux ami.",
      sections: [
        {
          title: "Réflexes utiles",
          list: [
            "Accueil prend -ueill, comme feuille. On n’écrit pas « acceuil ».",
            "Développement prend deux p, comme appeler au futur « j’appellerai » n’est pas le même mot : développement vient de développer.",
            "Parmi, malgré et volontiers n’ont pas de s final.",
            "Exorbitant n’a pas de h : il vient de l’orbite, pas d’« exhorter ».",
            "On écrit langage, avec un a. Language est l’anglais.",
            "Le trait d’union et le t euphonique : « parle-t-il », « va-t-il ». On n’écrit pas « parle-il »."
          ]
        }
      ]
    },
    {
      id: "homophones",
      title: "Homophones",
      intro: "Deux mots se prononcent pareil et ne s’écrivent pas pareil. On les distingue par la fonction, pas par l’oreille.",
      sections: [
        {
          title: "Les paires du concours",
          list: [
            "a / à : « a » est le verbe avoir (on peut le remplacer par avait). « à » est une préposition.",
            "et / est : « et » relie, « est » est le verbe être.",
            "on / ont : « on » est un pronom. « ont » est le verbe avoir (ils ont).",
            "ou / où : « ou » choisit, « où » situe.",
            "ce / se : « ce » désigne ou annonce. « se » est le pronom réfléchi, devant un verbe.",
            "ces / ses : « ces » est un démonstratif (ces dossiers-là). « ses » est un possessif (les dossiers de lui).",
            "quel que / quelque : « quel que » se sépare et s’accorde devant être au subjonctif (« quelle que soit »). « Quelque » est un déterminant ou un adverbe.",
            "quoique / quoi que : « quoique » signifie bien que. « Quoi que » signifie « quelle que soit la chose que »."
          ]
        }
      ]
    },
    {
      id: "accords",
      title: "Accords",
      intro: "On accorde le verbe avec son sujet, l’adjectif avec le nom, et le participe passé selon l’auxiliaire et la place du COD.",
      sections: [
        {
          title: "Participe passé",
          list: [
            "Avec être, le participe s’accorde avec le sujet : « elle est partie ».",
            "Avec avoir, il ne s’accorde pas si le COD est après le verbe : « elle a rédigé les procès-verbaux ».",
            "Avec avoir, il s’accorde avec le COD si celui-ci est placé avant : « les procès-verbaux qu’elle a rédigés », « les lettres qu’il a vues ».",
            "Un verbe pronominal suit la même logique que l’auxiliaire avoir quand le « se » n’est pas le COD. « Elle s’est lavé les mains » : le COD « les mains » est après, pas d’accord. « Elle s’est lavée » : pas d’autre COD, accord avec le sujet.",
            "« Se succéder » n’a pas de COD. On écrit « les patrouilles se sont succédé »."
          ]
        },
        {
          title: "Adjectifs et « tout »",
          list: [
            "L’adjectif de couleur simple s’accorde : « des vestes bleues ». Marron et orange restent invariables : « des chaussures marron ».",
            "Une couleur composée est invariable : « des vestes bleu marine ».",
            "Devant un adjectif féminin, « tout » adverbe s’accorde : « elles sont toutes prêtes ». Devant un adjectif masculin, il reste « tout » : « ils sont tout prêts »."
          ]
        }
      ]
    },
    {
      id: "conjugaison",
      title: "Conjugaison",
      intro: "Les pièges portent sur quelques verbes très employés et sur le choix du mode après « si » ou après « il faut que ».",
      sections: [
        {
          title: "Formes à savoir écrire",
          list: [
            "Présent : nous faisons, vous faites, ils voient. Pas de « fesons », pas de « voyent ».",
            "Futur de voir : je verrai (deux r). Conditionnel : je verrais (ai).",
            "Futur d’envoyer : j’enverrai. On n’écrit pas « j’enverai ».",
            "Impératif d’aller : « va au poste », mais « vas-y » devant le pronom y.",
            "Subjonctif : il faut que tu aies, que nous soyons, que vous fassiez. Pas de « soyions »."
          ]
        },
        {
          title: "Si et le conditionnel",
          list: [
            "On n’écrit jamais un conditionnel juste après si. « Si j’aurais su » est fautif.",
            "Hypothèse sur le passé : si + plus-que-parfait, résultat au conditionnel passé. « Si j’avais su, je serais venu plus tôt. »",
            "Hypothèse sur le présent : si + imparfait, résultat au conditionnel présent. « S’il pleuvait, la patrouille rentrerait. »"
          ]
        }
      ]
    },
    {
      id: "grammaire",
      title: "Grammaire",
      intro: "Identifier la nature d’un mot et sa fonction évite les accords au hasard. La nature dit ce qu’est le mot. La fonction dit ce qu’il fait dans la phrase.",
      sections: [
        {
          title: "Fonctions fréquentes",
          list: [
            "Sujet : ce qui commande l’accord du verbe. « La patrouille rentre. »",
            "COD : complète directement un verbe. « Le gardien rédige le procès-verbal. » On peut demander « rédige quoi ? ».",
            "COI : complète avec une préposition. « Il parle à la plaignante. »",
            "Attribut du sujet : après un verbe d’état, il qualifie le sujet. « Le major est expérimenté. »",
            "Un adverbe (« rapidement », « hier ») ne s’accorde pas. Il modifie un verbe, un adjectif ou un autre adverbe."
          ]
        }
      ]
    },
    {
      id: "vocabulaire",
      title: "Vocabulaire",
      intro: "Les paronymes se ressemblent et ne disent pas la même chose. Dans un procès-verbal, la confusion change le sens de l’infraction.",
      sections: [
        {
          title: "Paires à ne plus confondre",
          list: [
            "Infraction : violation de la loi pénale. Effraction : fait de forcer une fermeture ou une clôture.",
            "Éminent : qui s’élève au-dessus des autres, remarquable. Imminent : qui va se produire tout de suite.",
            "Éruption : jaillissement. Irruption : entrée soudaine.",
            "Censé : supposé. « Il est censé arriver à 8 heures. » Sensé : raisonnable. « Un avis sensé. »",
            "Davantage : plus. D’avantages : des bénéfices, au pluriel, est un autre groupe de mots.",
            "Session : une période de réunion. Cession : le fait de céder."
          ]
        }
      ]
    },
    {
      id: "syntaxe",
      title: "Syntaxe",
      intro: "Certaines tournures très répandues à l’oral sont tenues pour fautives à l’écrit administratif.",
      sections: [
        {
          title: "Constructions",
          list: [
            "On ne dit pas « malgré que ». On écrit « bien que » + subjonctif, ou « malgré » + nom : « malgré son retard ».",
            "Après que est suivi de l’indicatif : « après qu’il est parti ». Le subjonctif, ici, est une erreur de concours.",
            "Pallier se construit sans à : « pallier le manque », pas « pallier au manque ».",
            "Avoir besoin se construit avec dont, pas avec que : « les documents dont j’ai besoin ».",
            "Demi devant le nom est invariable et prend un trait d’union : « une demi-heure ». Après le nom, il s’accorde : « deux heures et demie »."
          ]
        }
      ]
    },
    {
      id: "comprehension",
      title: "Compréhension",
      intro: "On répond avec le texte, pas avec ce que l’on sait par ailleurs. Si le texte dit qu’un brigadier-chef transmet la procédure, la question porte sur ce qu’il fait dans le texte, même si un autre brigadier-chef pourrait être OPJ.",
      sections: [
        {
          title: "Méthode",
          list: [
            "Lire la question avant de relire le passage, puis retrouver la phrase exacte.",
            "Écarter la réponse qui ajoute une information absente.",
            "Repérer les négations et les limites : « seulement », « même si », « avant 18 heures »."
          ]
        }
      ]
    }
  ];

  q({ id: "f01", subject: "francais", theme: "homophones", difficulty: "facile", type: "qcm", prompt: "Complétez : « Il ___ décidé ___ partir à l’aube. »", choices: ["a / à", "à / a", "a / a", "à / à"], answer: 0, explanation: "« A » est le verbe avoir : il avait décidé. « À » est la préposition qui introduit partir. On ne peut pas remplacer le second mot par « avait »." });
  q({ id: "f02", subject: "francais", theme: "homophones", difficulty: "facile", type: "qcm", prompt: "Quelle phrase est correcte ?", choices: ["Le major est au bureau et il signe.", "Le major et au bureau est il signe.", "Le major est au bureau est il signe.", "Le major et au bureau et il signe."], answer: 0, explanation: "« Est » est le verbe être. « Et » relie « il signe » au reste. Les autres phrases mélangent les deux mots et ne veulent plus rien dire." });
  q({ id: "f03", subject: "francais", theme: "homophones", difficulty: "facile", type: "qcm", prompt: "Complétez : « ___ a vu le véhicule, et ils ___ prévenu le poste. »", choices: ["On / ont", "Ont / on", "On / on", "Ont / ont"], answer: 0, explanation: "« On » est le pronom indéfini, sujet de « a vu ». « Ont » est le verbe avoir : « ils ont prévenu », que l’on peut tourner en « ils avaient prévenu ». « Ont a vu » ne peut pas commencer la phrase." });
  q({ id: "f04", subject: "francais", theme: "homophones", difficulty: "moyen", type: "qcm", prompt: "Choisissez la graphie de : « Le service ___ il est affecté se trouve ___ à Lyon, ___ à Marseille. »", choices: ["où / ou / ou", "ou / où / ou", "où / où / ou", "ou / ou / où"], answer: 0, explanation: "« Où » localise le service. Les deux « ou » proposent un choix entre Lyon et Marseille." });
  q({ id: "f05", subject: "francais", theme: "homophones", difficulty: "moyen", type: "qcm", prompt: "« Il ___ souvient de ___ dossiers, pas de ___ de l’autre service. »", choices: ["se / ces / ceux", "ce / ses / ceux", "se / ses / ceux", "ce / ces / se"], answer: 2, explanation: "« Se souvenir » : se est le pronom réfléchi. « Ses dossiers » : les dossiers à lui. « Ceux » reprend des dossiers déjà nommés. « Ce » ne pourrait pas se placer devant « souvient »." });
  q({ id: "f06", subject: "francais", theme: "homophones", difficulty: "difficile", type: "qcm", prompt: "Quelle formulation est correcte ?", choices: ["Quelle que soit l’heure, prévenez le major.", "Quelque soit l’heure, prévenez le major.", "Quel que soit l’heure, prévenez le major.", "Quelle que soit l’heure, prévené le major."], answer: 0, explanation: "Devant « être » au subjonctif, on écrit « quel que », en deux mots, accordé avec le sujet : « quelle » parce que « heure » est féminin. « Quelque » en un mot ne s’emploie pas dans cette tournure. « Prévené » n’est pas un impératif." });
  q({ id: "f07", subject: "francais", theme: "homophones", difficulty: "difficile", type: "qcm", prompt: "Complétez : « ___ il soit en retard, il a tout noté, ___ tu en dises. »", choices: ["Quoique / quoi que", "Quoi que / quoique", "Quoique / quoique", "Quoi que / quoi que"], answer: 0, explanation: "« Quoique » signifie bien que et introduit la concession. « Quoi que tu en dises » signifie « quelle que soit la chose que tu en dises »." });

  q({ id: "f08", subject: "francais", theme: "orthographe", difficulty: "facile", type: "qcm", prompt: "Choisissez la graphie correcte.", choices: ["l’accueil", "l’acceuil", "l’acceil", "l’aceuil"], answer: 0, explanation: "Accueil s’écrit comme feuille : a-c-c-u-e-i-l. La suite -euil après le c est la faute la plus fréquente." });
  q({ id: "f09", subject: "francais", theme: "orthographe", difficulty: "facile", type: "cloze", prompt: "Écrivez le nom correctement. Il contient deux p.", before: "Le ", after: " de cette affaire demandera plusieurs semaines.", answers: ["développement"], explanation: "Développement prend deux p : dé-ve-lop-pe-ment. Une seule consonne est la graphie fautive." });
  q({ id: "f10", subject: "francais", theme: "orthographe", difficulty: "moyen", type: "qcm", prompt: "Quelle série est entièrement correcte ?", choices: ["parmi, malgré, volontiers", "parmis, malgré, volontier", "parmi, malgrés, volontiers", "parmis, malgrés, volontiers"], answer: 0, explanation: "Parmi, malgré et volontiers ne prennent pas de s. « Malgré » n’est pas le pluriel d’un nom." });
  q({ id: "f11", subject: "francais", theme: "orthographe", difficulty: "moyen", type: "qcm", prompt: "Le coût de cette mesure est…", choices: ["exorbitant", "exhorbitant", "hexorbitant", "exorbitent"], answer: 0, explanation: "Exorbitant n’a pas de h et se termine par -ant quand il qualifie un nom masculin singulier. Le h appartient à exhorter, qui est un autre verbe." });
  q({ id: "f12", subject: "francais", theme: "orthographe", difficulty: "facile", type: "qcm", prompt: "On écrit :", choices: ["le langage administratif", "le language administratif", "le langaje administratif", "le langage administratif"], answer: 0, explanation: "En français, le mot est langage, avec un a. Language est la graphie anglaise. « Langaje » n’existe pas." });
  q({ id: "f13", subject: "francais", theme: "orthographe", difficulty: "moyen", type: "correction", prompt: "Quelle est l’interrogation correctement écrite ?", faulty: "Parle-il vraiment au témoin ?", choices: ["Parle-t-il vraiment au témoin ?", "Parle-il vraiment au témoin ?", "Parlent-il vraiment au témoin ?", "Parle t’il vraiment au témoin ?"], answer: 0, explanation: "Entre le verbe en -e et le pronom « il », on ajoute un t euphonique, encadré de traits d’union : parle-t-il. L’apostrophe ne remplace pas ce t." });

  q({ id: "f14", subject: "francais", theme: "accords", difficulty: "facile", type: "qcm", prompt: "Quelle phrase est accordée ?", choices: ["Elle est partie à 6 heures.", "Elle est parti à 6 heures.", "Elle est parties à 6 heures.", "Elles est partie à 6 heures."], answer: 0, explanation: "Avec l’auxiliaire être, le participe s’accorde avec le sujet. « Elle » est féminin singulier : partie. Le verbe « est » reste au singulier." });
  q({ id: "f15", subject: "francais", theme: "accords", difficulty: "moyen", type: "cloze", prompt: "Accordez le participe passé, ou laissez-le invariable s’il le faut.", before: "Les lettres qu’il a ", after: " ce matin sont sur le bureau.", answers: ["vues"], explanation: "L’auxiliaire est avoir. Le COD « les lettres », féminin pluriel, est placé avant le verbe. Le participe passé s’accorde : vues." });
  q({ id: "f16", subject: "francais", theme: "accords", difficulty: "moyen", type: "qcm", prompt: "« Elle s’est lavé les mains. » Pourquoi « lavé » reste-t-il invariable ?", choices: ["Parce que le COD « les mains » est placé après le verbe", "Parce qu’un verbe pronominal ne s’accorde jamais", "Parce que « mains » est masculin", "Parce que l’auxiliaire est avoir, écrit « est » par erreur"], answer: 0, explanation: "Le verbe pronominal s’accorde comme un verbe conjugué avec avoir. Ici le COD est « les mains », placé après : pas d’accord. On écrirait « les mains qu’elle s’est lavées » si le COD passait avant. « Elle s’est lavée » s’accorde, lui, parce qu’il n’y a pas d’autre COD." });
  q({ id: "f17", subject: "francais", theme: "accords", difficulty: "difficile", type: "qcm", prompt: "Quelle phrase est correcte ?", choices: ["Les équipages se sont succédé toute la nuit.", "Les équipages se sont succédés toute la nuit.", "Les équipages se sont succédées toute la nuit.", "Les équipages se sont succédée toute la nuit."], answer: 0, explanation: "Succéder se construit avec un complément d’objet indirect : succéder à quelqu’un. Il n’y a pas de COD. Le participe passé reste donc invariable : succédé." });
  q({ id: "f18", subject: "francais", theme: "accords", difficulty: "moyen", type: "qcm", prompt: "Choisissez les accords justes.", choices: ["des vestes bleues et des chaussures marron", "des vestes bleu et des chaussures marrons", "des vestes bleues et des chaussures marrons", "des vestes bleu et des chaussures marron"], answer: 0, explanation: "Bleu est un adjectif de couleur simple : il s’accorde, « bleues ». Marron est invariable, comme orange. On n’écrit pas « marrons » pour la couleur." });
  q({ id: "f19", subject: "francais", theme: "accords", difficulty: "difficile", type: "qcm", prompt: "« Les deux gardiennes sont ___ prêtes. »", choices: ["toutes", "tout", "toute", "tous"], answer: 0, explanation: "« Tout », placé devant un adjectif féminin, s’accorde en genre et en nombre : toutes prêtes. Au masculin on écrirait « ils sont tout prêts ». « Tous » est le pronom ou le déterminant, pas cet adverbe." });
  q({ id: "f20", subject: "francais", theme: "accords", difficulty: "moyen", type: "correction", prompt: "Quelle reprise est correcte ?", faulty: "C’est moi qui est d’astreinte.", choices: ["C’est moi qui suis d’astreinte.", "C’est moi qui est d’astreinte.", "C’est moi qui sont d’astreinte.", "C’est moi qui es d’astreinte."], answer: 0, explanation: "Le pronom relatif « qui » a pour antécédent « moi », c’est-à-dire la première personne. Le verbe se met donc à la première personne : suis. La proximité de « c’est » ne commande pas l’accord." });

  q({ id: "f21", subject: "francais", theme: "conjugaison", difficulty: "facile", type: "qcm", prompt: "Nous ___ le point à 8 heures, puis vous ___ le compte rendu.", choices: ["faisons / faites", "fesons / faites", "faisons / faisez", "font / faites"], answer: 0, explanation: "Faire au présent : nous faisons, vous faites. « Fesons » et « faisez » n’existent pas. « Font » est la troisième personne du pluriel." });
  q({ id: "f22", subject: "francais", theme: "conjugaison", difficulty: "moyen", type: "qcm", prompt: "Demain, je ___ le témoin. Si j’avais le temps, je le ___ aujourd’hui.", choices: ["verrai / verrais", "verrais / verrai", "verrai / verrai", "verrais / verrais"], answer: 0, explanation: "Le futur de voir est je verrai, avec -ai. Le conditionnel présent est je verrais, avec -ais. Le premier membre est un futur certain. Le second dépend de « si » + imparfait : c’est le conditionnel." });
  q({ id: "f23", subject: "francais", theme: "conjugaison", difficulty: "moyen", type: "cloze", prompt: "Futur du verbe envoyer, première personne.", before: "Je ", after: " le rapport avant ce soir.", answers: ["enverrai"], explanation: "Le futur est j’enverrai, avec -rr-. « J’enverai », avec un seul r, est la graphie fautive. Le conditionnel serait « j’enverrais »." });
  q({ id: "f24", subject: "francais", theme: "conjugaison", difficulty: "facile", type: "qcm", prompt: "Quel impératif est correct ?", choices: ["Va au poste, et vas-y tout de suite si l’on t’appelle.", "Vas au poste, et va-y tout de suite.", "Va au poste, et va-y tout de suite.", "Vas au poste, et vas-y tout de suite."], answer: 0, explanation: "L’impératif d’aller perd le s : « va ». Il le reprend devant « y » ou « en » pour permettre la liaison : « vas-y ». Les deux formes figurent donc dans la bonne phrase, chacune à sa place." });
  q({ id: "f25", subject: "francais", theme: "conjugaison", difficulty: "difficile", type: "qcm", prompt: "« Il faut que tu ___ le dossier et que nous ___ prêts. »", choices: ["aies / soyons", "ait / soyions", "as / sommes", "aies / soyions"], answer: 0, explanation: "« Il faut que » appelle le subjonctif. Avoir : que tu aies. Être : que nous soyons. « Soyions » n’est pas une forme. L’indicatif (« as », « sommes ») ne convient pas après « il faut que »." });
  q({ id: "f26", subject: "francais", theme: "conjugaison", difficulty: "difficile", type: "correction", prompt: "Corrigez l’hypothèse.", faulty: "Si j’aurais su, je serais venu plus tôt.", choices: ["Si j’avais su, je serais venu plus tôt.", "Si j’aurais su, je serais venu plus tôt.", "Si j’avais su, je serai venu plus tôt.", "Si j’aurais su, je serai venu plus tôt."], answer: 0, explanation: "On ne met pas le conditionnel après si. Pour une hypothèse sur le passé : si + plus-que-parfait (« j’avais su »), et le résultat au conditionnel passé (« je serais venu »). « Je serai venu » est un futur antérieur, qui ne conclut pas cette hypothèse." });

  q({ id: "f27", subject: "francais", theme: "grammaire", difficulty: "facile", type: "qcm", prompt: "Dans « Le gardien rédige le procès-verbal », « le procès-verbal » est…", choices: ["complément d’objet direct", "sujet", "attribut du sujet", "complément d’objet indirect"], answer: 0, explanation: "On demande « rédige quoi ? ». Le groupe répond sans préposition : c’est le COD. Le sujet est « le gardien »." });
  q({ id: "f28", subject: "francais", theme: "grammaire", difficulty: "moyen", type: "qcm", prompt: "Dans « Le major est expérimenté », « expérimenté » est…", choices: ["attribut du sujet", "COD", "adverbe", "complément circonstanciel"], answer: 0, explanation: "Après le verbe d’état « être », l’adjectif qualifie le sujet. C’est l’attribut du sujet. Il s’accorde avec « major »." });
  q({ id: "f29", subject: "francais", theme: "grammaire", difficulty: "moyen", type: "qcm", prompt: "« Rapidement » dans « Il referme rapidement le dossier » est…", choices: ["un adverbe", "un adjectif qualificatif", "un COD", "une conjonction"], answer: 0, explanation: "Rapidement modifie le verbe refermer. C’est un adverbe. Il est invariable : on ne l’accorde pas avec le sujet." });
  q({ id: "f30", subject: "francais", theme: "grammaire", difficulty: "difficile", type: "qcm", prompt: "Dans « Il remet le récépissé à la plaignante », « à la plaignante » est…", choices: ["complément d’objet indirect", "sujet", "épithète", "apposition"], answer: 0, explanation: "Remettre quelque chose à quelqu’un : « le récépissé » est COD, « à la plaignante » est COI, introduit par à. Une épithète serait un adjectif collé au nom." });

  q({ id: "f31", subject: "francais", theme: "vocabulaire", difficulty: "facile", type: "qcm", prompt: "Une effraction, c’est…", choices: ["le fait de forcer une fermeture ou une clôture", "toute violation de la loi pénale", "une peine d’amende", "une dispute entre voisins"], answer: 0, explanation: "L’infraction est la violation de la loi pénale. L’effraction est le bris ou le forcement d’un accès. Un vol avec effraction cumule les deux idées : il ne faut pas les employer l’une pour l’autre." });
  q({ id: "f32", subject: "francais", theme: "vocabulaire", difficulty: "moyen", type: "qcm", prompt: "Quelle phrase emploie les deux paronymes au bon sens ?", choices: ["Un danger imminent menace le dispositif ; un juriste éminent a été consulté.", "Un danger éminent menace le dispositif ; un juriste imminent a été consulté.", "Un danger imminent menace le dispositif ; un juriste imminent a été consulté.", "Un danger éminent menace le dispositif ; un juriste éminent a été consulté."], answer: 0, explanation: "Imminent signifie « sur le point de se produire » : un danger imminent. Éminent signifie « remarquable, qui se distingue » : un juriste éminent. Les deux mots ne s’échangent pas." });
  q({ id: "f33", subject: "francais", theme: "vocabulaire", difficulty: "moyen", type: "qcm", prompt: "« Il est ___ arriver à 8 heures » signifie qu’il est supposé arriver à 8 heures.", choices: ["censé", "sensé", "sensée", "censée"], answer: 0, explanation: "Censé signifie supposé. Sensé signifie raisonnable. Le sujet « il » est masculin : censé, pas censée." });
  q({ id: "f34", subject: "francais", theme: "vocabulaire", difficulty: "difficile", type: "qcm", prompt: "L’entrée soudaine des équipages dans le hall est une…", choices: ["irruption", "éruption", "interruption", "éruption cutanée"], answer: 0, explanation: "L’irruption est une entrée brusque. L’éruption est un jaillissement, au sens d’un volcan ou de la peau. L’interruption est le fait d’arrêter quelque chose." });

  q({ id: "f35", subject: "francais", theme: "syntaxe", difficulty: "moyen", type: "correction", prompt: "Corrigez la concession.", faulty: "Malgré qu’il soit en retard, il a prévenu.", choices: ["Bien qu’il soit en retard, il a prévenu.", "Malgré qu’il soit en retard, il a prévenu.", "Malgré qu’il est en retard, il a prévenu.", "Bien qu’il est en retard, il a prévenu."], answer: 0, explanation: "« Malgré que » n’est pas une tournure correcte. On écrit « bien que » suivi du subjonctif : « bien qu’il soit ». « Bien qu’il est » mélange la bonne conjonction et le mauvais mode. On pouvait aussi écrire « malgré son retard »." });
  q({ id: "f36", subject: "francais", theme: "syntaxe", difficulty: "difficile", type: "qcm", prompt: "Après qu’il ___ parti, le poste a fermé.", choices: ["est", "soit", "sera", "serait"], answer: 0, explanation: "« Après que » est suivi de l’indicatif, pas du subjonctif. Le passé composé « est parti » convient au fait accompli. « Soit parti » est la faute que l’on fait par analogie avec « avant que »." });
  q({ id: "f37", subject: "francais", theme: "syntaxe", difficulty: "moyen", type: "correction", prompt: "Corrigez la construction du verbe.", faulty: "Il faut pallier au manque d’effectifs.", choices: ["Il faut pallier le manque d’effectifs.", "Il faut pallier au manque d’effectifs.", "Il faut pallier du manque d’effectifs.", "Il faut palier le manque d’effectifs."], answer: 0, explanation: "Pallier est transitif direct : pallier un manque, sans préposition. Il prend deux l. « Palier » avec un seul l est le nom qui désigne un étage." });
  q({ id: "f38", subject: "francais", theme: "syntaxe", difficulty: "facile", type: "qcm", prompt: "Les pièces ___ j’ai besoin sont dans le coffre.", choices: ["dont", "que", "qui", "où"], answer: 0, explanation: "On a besoin de quelque chose. Le relatif qui reprend ce complément est « dont ». « Que » introduirait un COD, ce que « avoir besoin » ne supporte pas." });
  q({ id: "f39", subject: "francais", theme: "syntaxe", difficulty: "moyen", type: "qcm", prompt: "Quelle écriture est correcte ?", choices: ["une demi-heure, et deux heures et demie", "une demie-heure, et deux heures et demie", "une demi-heure, et deux heures et demi", "une demie heure, et deux heure et demie"], answer: 0, explanation: "Devant le nom, demi est invariable et prend un trait d’union : une demi-heure. Après le nom, il s’accorde en genre : deux heures et demie, parce que heure est féminin." });

  q({ id: "f40", subject: "francais", theme: "comprehension", difficulty: "facile", type: "qcm", passage: "fr-service", prompt: "À quelle heure le brigadier-chef Morel prend-il son service ?", choices: ["À 13 heures", "À 18 heures", "Dans la nuit", "En fin d’après-midi seulement"], answer: 0, explanation: "La première phrase du texte le dit : il prend son service à 13 heures. La nuit est le moment du vol, pas celui de la prise de service." });
  q({ id: "f41", subject: "francais", theme: "comprehension", difficulty: "facile", type: "qcm", passage: "fr-service", prompt: "Qu’est-ce que l’auteur du vol a forcé ?", choices: ["La fenêtre de la cuisine", "La porte du commissariat", "Le coffre de la patrouille", "Le véhicule de l’habitante"], answer: 0, explanation: "Le texte dit : « l’auteur a forcé la fenêtre de la cuisine et emporté un ordinateur ». Les autres accès ne sont pas mentionnés." });
  q({ id: "f42", subject: "francais", theme: "comprehension", difficulty: "moyen", type: "qcm", passage: "fr-service", prompt: "Selon le texte, qui décidera de la suite donnée à la procédure ?", choices: ["L’officier de police judiciaire de permanence", "L’habitante", "L’enfant raccompagné", "Le gardien, seul, sans transmission"], answer: 0, explanation: "Le brigadier-chef transmet la procédure à l’OPJ de permanence, « qui décidera de la suite ». Le texte ne dit pas que le gardien tranche lui-même." });
  q({ id: "f43", subject: "francais", theme: "comprehension", difficulty: "moyen", type: "qcm", passage: "fr-service", prompt: "Laquelle de ces actions n’est pas citée par le gardien comme faisant partie du service ?", choices: ["Juger l’auteur", "Porter assistance aux personnes", "Prévenir", "Constater les infractions"], answer: 0, explanation: "La dernière phrase cite l’assistance, la prévention et la constatation. Juger n’y figure pas : ce n’est pas une mission que le texte attribue au gardien." });
  q({ id: "f44", subject: "francais", theme: "comprehension", difficulty: "moyen", type: "qcm", passage: "fr-note", prompt: "Que doivent relever les équipages ?", choices: ["Les véhicules stationnés sur le passage protégé de l’avenue Jean-Jaurès", "Tous les véhicules de l’avenue, même ceux qui circulent", "Les contrôles d’identité en priorité", "Les seuls véhicules verbalisés après 18 heures"], answer: 0, explanation: "La note limite la mission : les véhicules stationnés sur le passage protégé de l’avenue Jean-Jaurès, avant 18 heures. Elle dit que les verbalisations ne concernent pas les contrôles d’identité." });
  q({ id: "f45", subject: "francais", theme: "comprehension", difficulty: "difficile", type: "qcm", passage: "fr-note", prompt: "Les équipages doivent rendre compte au major Leroy…", choices: ["même s’ils n’ont dressé aucun procès-verbal", "seulement s’ils ont verbalisé", "le lendemain matin", "uniquement si un conducteur conteste"], answer: 0, explanation: "La dernière phrase est explicite : le compte rendu a lieu à la fin de la vacation, même en l’absence de procès-verbal. Une lecture trop rapide retient seulement l’idée de verbalisation." });

  [
    ["cf01", "a / à", "« A » est le verbe avoir, « à » est une préposition.", "On remplace « a » par « avait ». Si la phrase tient encore, c’est le verbe. « Il a décidé » devient « il avait décidé »."],
    ["cf02", "Participe passé avec avoir", "On accorde avec le COD seulement s’il est placé avant.", "« Elle a vu les lettres » : pas d’accord. « Les lettres qu’elle a vues » : accord au féminin pluriel."],
    ["cf03", "Se succéder", "Le participe reste invariable.", "Succéder à quelqu’un n’a pas de COD. « Ils se sont succédé »."],
    ["cf04", "Après si", "Pas de conditionnel.", "« Si j’avais su, je serais venu. » Le conditionnel est dans le résultat, jamais juste après si."],
    ["cf05", "Malgré que", "Tournure à écarter.", "On écrit « bien que » + subjonctif, ou « malgré » + nom."],
    ["cf06", "Après que", "Indicatif, pas subjonctif.", "« Après qu’il est parti. » « Avant que », au contraire, prend le subjonctif."],
    ["cf07", "Pallier", "Complément direct, deux l.", "Pallier un manque. Pas « pallier à ». Ne pas confondre avec le nom « palier »."],
    ["cf08", "Censé / sensé", "Censé : supposé. Sensé : raisonnable.", "« Il est censé venir. » « Une remarque sensée. »"],
    ["cf09", "Effraction / infraction", "Forcer une fermeture, ce n’est pas le nom de toute infraction.", "L’infraction est la violation de la loi pénale. L’effraction est le forcement d’un accès."],
    ["cf10", "Quel que", "Deux mots devant être au subjonctif, et il s’accorde.", "« Quelle que soit l’heure. » « Quelque » en un mot est un autre mot."],
    ["cf11", "Quoique / quoi que", "Quoique = bien que. Quoi que = quelle que soit la chose que.", "« Quoique fatigué, il a fini. » « Quoi que tu décides. »"],
    ["cf12", "Demi", "Invariable et trait d’union devant le nom.", "« Une demi-heure. » Après le nom : « une heure et demie »."],
    ["cf13", "Vas-y", "Le s de l’impératif revient devant y.", "« Va au poste », mais « vas-y »."],
    ["cf14", "Tout devant l’adjectif", "Il s’accorde au féminin.", "« Elles sont toutes prêtes. » « Ils sont tout prêts. »"],
    ["cf15", "Dont", "Reprend un complément en de.", "« Les pièces dont j’ai besoin », parce qu’on a besoin de quelque chose."],
    ["cf16", "Imminent / éminent", "Imminent : tout de suite. Éminent : remarquable.", "Un danger imminent. Un juriste éminent."]
  ].forEach(function (row) {
    carte({ id: row[0], deck: "francais", tag: "Français", front: row[1], back: row[2], explain: row[3] });
  });
})(typeof window !== "undefined" ? window : globalThis);
