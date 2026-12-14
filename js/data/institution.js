(function (root) {
  "use strict";

  const PN = (root.PN = root.PN || {});

  function q(item) {
    PN.questions.push(item);
  }
  function carte(item) {
    PN.cartes.push(item);
  }

  PN.fichesInstitution = [
    {
      id: "organisation",
      title: "Organisation de la Police nationale",
      intro: "La police nationale relève du ==ministre de l’Intérieur==. L’article **L. 411-1** du code de la sécurité intérieure le dit expressément, avec une réserve : la ==police judiciaire== s’exerce selon le code de procédure pénale, sous l’autorité des **magistrats**.",
      schema: "directions-actives",
      sections: [
        {
          kind: "rule",
          title: "Le directeur général",
          paragraphs: [
            "Le ==directeur général de la police nationale== (DGPN) commande les directions et les services. Il est nommé en **conseil des ministres**. Un ==directeur des services actifs==, titre de directeur général adjoint, le supplée en cas d’absence."
          ]
        },
        {
          kind: "compare",
          title: "Directions et services actifs",
          lead: "Depuis 2023, plusieurs directions centrales sont devenues des ==directions nationales==. Elles fixent la doctrine ; le commandement territorial relève du DGPN, sous l’autorité des préfets.",
          list: [
            "==IGPN== : contrôle des services et enquêtes sur les manquements.",
            "==DNPJ== : filière judiciaire et criminalité la plus grave.",
            "==DNSP== : la plus importante des directions actives · commissariats et sécurité du quotidien.",
            "==DNPAF== : frontières, immigration, sûreté des flux.",
            "==DNRT== : renseignement de terrain. Elle ne se confond __pas__ avec la DGSI.",
            "==DCCRS== : a gardé le qualificatif « centrale » · maintien de l’ordre et renforts.",
            "==Académie de police== : recrutement et formation.",
            "==SDLP== : protection des hautes personnalités.",
            "==SNPS== : police scientifique · corps **scientifiques**, pas gardiens.",
            "==RAID== : recherche, assistance, intervention, dissuasion."
          ]
        },
        {
          kind: "remember",
          title: "Soutien et services partagés",
          paragraphs: [
            "La direction des ressources humaines, des finances et des soutiens gère les corps et l’appui. Certains services sont **partagés** avec la gendarmerie : coopération internationale de sécurité, agence du numérique des forces de sécurité intérieure, service statistique ministériel."
          ]
        }
      ],
      retenir: [
        "Police nationale → ministre de l’Intérieur · PJ → magistrats",
        "==DNRT== ∈ police nationale · ==DGSI== ∉ DGPN"
      ],
      notes: [
        {
          tone: "alert",
          title: "La DGSI n’est pas une direction de la DGPN",
          text: "La ==DGSI== est le service de renseignement intérieur. Elle dépend du ministre de l’Intérieur, __pas__ du DGPN. La ==DNRT==, elle, est bien dans la police nationale."
        }
      ]
    },
    {
      id: "territoire",
      title: "Organisation territoriale",
      intro: "Le décret n° **2023-1013** du 2 novembre 2023 a unifié le commandement territorial. Hors préfecture de police, un ==directeur départemental== réunit les filières autrefois séparées.",
      schema: "chaine-territoire",
      sections: [
        {
          kind: "method",
          title: "La chaîne, du ministre au commissariat",
          lead: "Retenez l’ordre **du haut vers le bas**.",
          list: [
            "Le ==ministre de l’Intérieur==.",
            "Le ==DGPN==.",
            "Le ==directeur zonal== (zones de défense, __sauf Paris__) : anime, coordonne, oriente et contrôle.",
            "Le ==directeur départemental== (ou interdépartemental).",
            "La ==circonscription de police nationale== : échelon de base (ex-circonscription de sécurité publique)."
          ],
          paragraphs: [
            "Le directeur zonal et le directeur départemental sont choisis dans le corps de ==conception et de direction==. Une DDPN comprend notamment PJ, sécurité publique, renseignement territorial, recrutement et formation, soutien et état-major.",
            "Le mot **commissariat** désigne toujours le service que le public fréquente : il n’a __pas__ disparu."
          ]
        },
        {
          kind: "trap",
          title: "Paris, petite couronne et outre-mer",
          paragraphs: [
            "Pas de DDPN à ==Paris==, ==Hauts-de-Seine==, ==Seine-Saint-Denis== ni ==Val-de-Marne== : ces départements relèvent de la ==préfecture de police==. Le **préfet de police** n’est __pas__ un grade de policier : c’est un préfet.",
            "En outre-mer : ==direction territoriale== de la police nationale.",
            "Les préfets ont autorité pour la ==police administrative==. Le **procureur** et le **juge d’instruction** gardent la direction de la ==police judiciaire==."
          ]
        }
      ],
      retenir: [
        "Ministre → DGPN → zonal → départemental → circonscription",
        "Paris + petite couronne = préfecture de police · pas de DDPN"
      ],
      notes: [
        {
          tone: "",
          title: "Sept zones de défense",
          text: "Métropole : ==Paris==, Nord, Ouest, Sud-Ouest, Sud, Sud-Est, Est. Directions zonales partout **sauf** dans la zone de Paris."
        }
      ]
    },
    {
      id: "missions",
      title: "Missions et cadre juridique",
      intro: "L’article ==R. 411-2== du CSI liste les missions des fonctionnaires actifs. Elles s’exécutent dans le respect des principes républicains et du **code de déontologie**.",
      sections: [
        {
          kind: "rule",
          title: "Les neuf missions de l’article R. 411-2",
          list: [
            "Protection des personnes et des biens.",
            "Prévention de la criminalité et de la délinquance.",
            "==Police administrative==.",
            "Recherche et constatation des infractions, recherche et arrestation de leurs auteurs.",
            "Recherche de renseignements.",
            "Maintien de l’ordre public.",
            "Coopération internationale.",
            "État-major et soutien des activités opérationnelles.",
            "Formation des personnels."
          ]
        },
        {
          kind: "compare",
          title: "Police administrative et police judiciaire",
          schema: "admin-judiciaire",
          paragraphs: [
            "La ==police administrative== **prévient** les troubles (ministre, préfet, maire). La ==police judiciaire== **constate** les infractions, rassemble les preuves et recherche les auteurs (sous le **procureur**, ou le juge d’instruction).",
            "Un même policier passe de l’une à l’autre selon l’==acte== : secourir / prévenir un attroupement → administrative · dresser PV d’un délit → judiciaire."
          ]
        },
        {
          kind: "rule",
          title: "OPJ, APJ, APJA",
          schema: "opj-apj",
          paragraphs: [
            "Trois qualités, trois articles du CPP : ==16==, ==20==, ==21==. Une ordonnance prévoit de les réécrire au **1er janvier 2029** ; jusqu’à cette date, ces articles restent applicables."
          ]
        }
      ],
      table: {
        caption: "Qualités judiciaires utiles au concours de gardien de la paix.",
        headers: ["Qualité", "Qui", "Pouvoir à retenir"],
        rows: [
          ["==OPJ== — art. **16**", "Commissaires et officiers ; CEA désignés nominativement", "Peut décider d’une ==garde à vue== (+ emploi + habilitation du procureur général)."],
          ["==APJ== — art. **20**", "Actifs titulaires et stagiaires qui ne sont pas OPJ", "Seconde l’OPJ, constate, reçoit les déclarations. __Ne décide pas__ de la GAV."],
          ["==APJA== — art. **21**", "Policiers adjoints, agents de police municipale…", "Pouvoirs limités : constatations et relevés d’identité prévus par la loi."]
        ]
      },
      sectionsAfter: [
        {
          kind: "method",
          title: "Devenir OPJ quand on est gardien",
          paragraphs: [
            "Commissaire et officier : OPJ **de corps**. Gardien / brigadier-chef / major : désignation par arrêté (Justice + Intérieur), avec au moins **30 mois** depuis le début de la formation (dont **6 mois** en emploi d’APJ) et affectation dans un service inscrit sur une liste.",
            "GAV de droit commun : ==24 h==, avis du procureur dès le début, prolongation possible de 24 h. L’**APJ** ne prend __pas__ ces décisions."
          ]
        },
        {
          kind: "remember",
          title: "Déontologie et classification des infractions",
          paragraphs: [
            "Déontologie : loyauté, impartialité, probité, dignité. La force n’est employée que si elle est ==nécessaire== et ==proportionnée==.",
            "Infractions : ==contravention== (tribunal de police) · ==délit== (correctionnel, emprisonnement ≤ 10 ans) · ==crime== (cour d’assises / cour criminelle départementale)."
          ]
        }
      ],
      retenir: [
        "Administrative = prévenir · Judiciaire = constater / rechercher",
        "OPJ art. 16 · APJ art. 20 · APJA art. 21 · GAV = décision d’OPJ"
      ]
    },
    {
      id: "forces",
      title: "Police nationale, gendarmerie, police municipale",
      intro: "Trois forces, **trois statuts**, trois autorités. Le zonage police / gendarmerie est fixé par l’autorité administrative : il ne suffit __pas__ de dire « villes / campagnes ».",
      schema: "trois-forces",
      sections: [
        {
          kind: "compare",
          title: "Ce qu’il faut comparer",
          paragraphs: [
            "La ==gendarmerie nationale== est une **force armée**. Depuis 2009 : ministre de l’==Intérieur== pour organisation, gestion et emploi ; ministre des ==Armées== pour les missions militaires. Grades **militaires**. Zone surtout rurale, périurbaine et voies de communication.",
            "La ==police municipale== : fonctionnaires **territoriaux**, sous l’autorité du ==maire== (art. **L. 511-1**). Ils sont ==APJA==, __pas__ OPJ. Dès **3 agents** (ou sur demande du maire), une convention de coordination lie maire, préfet et procureur."
          ]
        }
      ],
      table: {
        caption: "Trois forces, trois rattachements — tableau à mémoriser.",
        headers: ["", "Police nationale", "Gendarmerie", "Police municipale"],
        rows: [
          ["**Statut**", "Fonctionnaires civils de l’État", "**Militaires**", "Fonctionnaires territoriaux"],
          ["**Autorité**", "Intérieur · magistrats (PJ)", "Intérieur · Armées (militaire) · magistrats (PJ)", "==Maire=="],
          ["**Territoire**", "Zones police (agglomérations)", "Rural, périurbain, voies", "La **commune**"],
          ["**Qualité**", "OPJ / APJ / APJA", "OPJ / APJ", "==APJA=="],
          ["**Texte**", "L. 411-1 · R. 411-2", "L. 421-1 · L. 421-2", "L. 511-1"]
        ]
      },
      retenir: [
        "PN = civils État · GN = militaires · PM = territoriaux / maire / APJA"
      ]
    },
    {
      id: "ministere",
      title: "Le ministère de l’Intérieur",
      intro: "Place ==Beauvau==. Pour le concours : savoir **qui commande qui**, et ne pas placer la police judiciaire dans le mauvais ministère.",
      schema: "ministeres",
      sections: [
        {
          kind: "rule",
          title: "Ce que le ministre dirige",
          paragraphs: [
            "Le ministre de l’==Intérieur== a autorité sur la **police nationale** et, pour organisation / gestion / emploi, sur la **gendarmerie**. La ==DGSI== relève aussi de lui, sans être une direction de la PN.",
            "Le ==préfet== représente l’État : autorité pour la police **administrative**. Le préfet de police (Paris, Bouches-du-Rhône) n’est __pas__ un commissaire au sommet de la hiérarchie."
          ]
        },
        {
          kind: "trap",
          title: "Ne pas confondre avec la Justice",
          lead: "Le garde des Sceaux __ne gère pas__ les commissariats.",
          paragraphs: [
            "Le ministère de la ==Justice== porte le parquet, les juridictions et l’administration pénitentiaire. Le **procureur** dirige l’action publique et la police judiciaire. Le **juge d’instruction** dirige les commissions rogatoires."
          ],
          list: [
            "==CSI== : institution, missions, déontologie.",
            "==CPP== : enquête, OPJ / APJ / APJA, garde à vue.",
            "==Code pénal== : infractions et peines."
          ]
        }
      ],
      retenir: [
        "Intérieur administre la police · Justice dirige l’enquête judiciaire",
        "CSI / CPP / Code pénal : trois codes, trois rôles"
      ]
    }
  ];

  q({ id: "i01", subject: "institution", theme: "grades", difficulty: "facile", type: "qcm", prompt: "Quel est l’ordre des grades du corps d’encadrement et d’application, du moins élevé au plus élevé ?", choices: ["Gardien de la paix, brigadier, brigadier-chef, major", "Gardien de la paix, brigadier-chef, major", "Gardien de la paix, major, brigadier-chef", "Sous-brigadier, gardien de la paix, major"], answer: 1, explanation: "Depuis le 1er août 2023, le corps compte trois grades : gardien de la paix, brigadier-chef, major. Le brigadier a été supprimé. Le sous-brigadier n’est qu’une appellation du gardien." });
  q({ id: "i02", subject: "institution", theme: "grades", difficulty: "facile", type: "qcm", prompt: "Comment s’appellent les trois corps actifs ?", choices: ["Maîtrise, officiers, commissaires", "Encadrement et application, commandement, conception et direction", "Sécurité publique, police judiciaire, CRS", "Gardiens, gradés, commissaires"], answer: 1, explanation: "Les personnels actifs sont répartis en corps d’encadrement et d’application, corps de commandement et corps de conception et de direction. « Sécurité publique » ou « CRS » sont des directions, pas des corps." });
  q({ id: "i03", subject: "institution", theme: "grades", difficulty: "facile", type: "qcm", prompt: "Quel est le grade le plus élevé de la police nationale ?", choices: ["Contrôleur général", "Directeur des services actifs", "Commissaire général", "Commandant divisionnaire"], answer: 2, explanation: "Le commissaire général est le dernier grade du corps de conception et de direction, et le grade le plus élevé. Contrôleur général et directeur des services actifs sont des emplois, pas des grades." });
  q({ id: "i04", subject: "institution", theme: "grades", difficulty: "moyen", type: "qcm", prompt: "Le lieutenant de police est…", choices: ["Le premier grade du corps de commandement", "Une appellation du capitaine pendant quatre ans après la titularisation", "Le grade situé entre le major et le capitaine", "L’appellation du commandant pendant quatre ans"], answer: 1, explanation: "Le corps de commandement a trois grades : capitaine, commandant, commandant divisionnaire. « Lieutenant » est le titre porté par le capitaine durant les quatre premières années, avec deux galons. Ce n’est pas un grade supplémentaire." });
  q({ id: "i05", subject: "institution", theme: "grades", difficulty: "moyen", type: "qcm", prompt: "Que devient le gardien de la paix à partir du 6e échelon ?", choices: ["Il est promu brigadier-chef d’office", "Il peut porter l’appellation et le galon de sous-brigadier, sans changer de grade", "Il passe major", "Il devient officier de police judiciaire"], answer: 1, explanation: "L’appellation de sous-brigadier et le galon lézarde triple marquent l’ancienneté à l’intérieur du grade de gardien. L’échelon n’est pas une promotion de grade, et l’habilitation d’OPJ est une autre procédure." });
  q({ id: "i06", subject: "institution", theme: "grades", difficulty: "difficile", type: "qcm", prompt: "Au titre de quelles années les promotions au grade de brigadier-chef ont-elles été suspendues ?", choices: ["2020 à 2022", "2022 à 2024", "2024 à 2026", "2025 à 2028"], answer: 2, explanation: "L’article 24 du statut du CEA, issu du décret du 28 juillet 2023, suspend les promotions de gardien à brigadier-chef au titre des années 2024, 2025 et 2026. Elles reprennent à compter de 2027. La classe normale et la classe supérieure du brigadier-chef, elles, durent jusqu’au 31 décembre 2028." });
  q({ id: "i07", subject: "institution", theme: "grades", difficulty: "difficile", type: "qcm", prompt: "Quel insigne distingue le commandant divisionnaire du commandant ?", choices: ["Un cinquième galon or", "Une pointe de diamant or, les quatre galons restant argentés", "Une branche de chêne", "Deux étoiles"], answer: 1, explanation: "Le commandant porte quatre galons argentés. Le commandant divisionnaire conserve ces quatre galons et y ajoute une pointe de diamant or. Le diamant argent désigne l’emploi de commandant divisionnaire fonctionnel. Les étoiles ne sont pas l’insigne des commissaires." });
  q({ id: "i08", subject: "institution", theme: "grades", difficulty: "moyen", type: "qcm", prompt: "L’insigne du commissaire de police est…", choices: ["Deux étoiles or", "Une branche de cinq feuilles de chêne et un gland", "Trois galons or", "Un galon à raie rouge"], answer: 1, explanation: "Les commissaires portent une branche de chêne : cinq feuilles et un gland pour le commissaire, sept feuilles et deux glands pour le divisionnaire, neuf feuilles et trois glands avec deux diamants or pour le commissaire général. Le galon à raie rouge est celui du brigadier-chef et du major." });
  q({ id: "i09", subject: "institution", theme: "grades", difficulty: "facile", type: "qcm", prompt: "Qui encadre les gardiens de la paix, les policiers adjoints et les réservistes, selon le statut du CEA ?", choices: ["Seuls les commissaires", "Les majors et les brigadiers-chefs", "Les seuls capitaines", "Les policiers adjoints"], answer: 1, explanation: "L’article 2 du décret du 23 décembre 2004, dans sa rédaction de 2023, confie cet encadrement aux majors et aux brigadiers-chefs. Les gardiens peuvent déjà encadrer des policiers adjoints." });
  q({ id: "i10", subject: "institution", theme: "organisation", difficulty: "facile", type: "qcm", prompt: "Quelle direction a conservé le nom de « direction centrale » après la réforme de 2023 ?", choices: ["La police judiciaire", "La sécurité publique", "Les compagnies républicaines de sécurité", "La police aux frontières"], answer: 2, explanation: "La DNPJ, la DNSP et la DNPAF sont des directions nationales. Les CRS restent une direction centrale : la DCCRS. Retenir l’exception évite l’erreur mécanique « tout est devenu national »." });
  q({ id: "i11", subject: "institution", theme: "organisation", difficulty: "moyen", type: "qcm", prompt: "La direction nationale du renseignement territorial…", choices: ["Est le nouveau nom de la DGSI", "Est une direction de la police nationale, distincte de la DGSI", "Dépend du ministère des Armées", "A été supprimée en 2023"], answer: 1, explanation: "La réforme a sorti le renseignement territorial de l’ancienne direction centrale de la sécurité publique et en a fait une direction nationale rattachée au directeur général. La DGSI reste un service de renseignement à part, hors DGPN." });
  q({ id: "i12", subject: "institution", theme: "organisation", difficulty: "moyen", type: "qcm", prompt: "À quoi sert l’académie de police ?", choices: ["Au seul maintien de l’ordre", "Au recrutement et à la formation", "À la protection des personnalités", "Aux analyses scientifiques"], answer: 1, explanation: "L’académie de police est la direction chargée du recrutement et de la formation. Elle a pris la suite de l’ancienne direction centrale du recrutement et de la formation. Le service de la protection et le service national de police scientifique sont d’autres services." });
  q({ id: "i13", subject: "institution", theme: "organisation", difficulty: "difficile", type: "qcm", prompt: "Depuis 2023, une direction nationale de la police…", choices: ["Commande opérationnellement tous les commissariats de sa filière", "Fixe la doctrine et anime la filière ; le commandement territorial passe par le directeur général et les préfets", "A été placée sous la gendarmerie", "N’a plus aucun service rattaché"], answer: 1, explanation: "Les directions nationales conçoivent, animent et orientent. Elles conservent une autorité hiérarchique sur les structures qui leur sont directement rattachées, comme des offices centraux, mais le directeur national ne commande plus opérationnellement les échelons déconcentrés de la filière." });
  q({ id: "i14", subject: "institution", theme: "organisation", difficulty: "facile", type: "qcm", prompt: "Que signifie le sigle RAID ?", choices: ["Recherche, assistance, intervention, dissuasion", "Renseignement, analyse, investigation, défense", "Régiment d’appui et d’intervention départemental", "Réseau d’alerte intérieur et diplomatique"], answer: 0, explanation: "Le RAID est l’unité de recherche, d’assistance, d’intervention et de dissuasion. C’est un service actif rattaché à la direction générale, pas un grade." });
  q({ id: "i15", subject: "institution", theme: "territoire", difficulty: "moyen", type: "qcm", prompt: "Où n’existe-t-il pas de direction départementale de la police nationale ?", choices: ["À Lyon et à Marseille seulement", "À Paris et dans les Hauts-de-Seine, la Seine-Saint-Denis et le Val-de-Marne", "Dans tous les départements de plus d’un million d’habitants", "En outre-mer uniquement"], answer: 1, explanation: "Le décret du 2 novembre 2023 exclut Paris, les Hauts-de-Seine, la Seine-Saint-Denis et le Val-de-Marne, qui relèvent de la préfecture de police. L’outre-mer est couvert par des directions territoriales, ce qui est une autre organisation, pas une absence de police." });
  q({ id: "i16", subject: "institution", theme: "territoire", difficulty: "moyen", type: "qcm", prompt: "La circonscription de police nationale…", choices: ["A remplacé, comme échelon de base, l’ancienne circonscription de sécurité publique", "Est le nouveau nom de la direction générale", "N’existe qu’à Paris", "Est une juridiction"], answer: 0, explanation: "Hors préfecture de police, la direction départementale comprend une ou plusieurs circonscriptions de police nationale. C’est l’échelon territorial de base, successeur de la circonscription de sécurité publique. Le commissariat demeure le service connu du public." });
  q({ id: "i17", subject: "institution", theme: "territoire", difficulty: "difficile", type: "qcm", prompt: "Les directions zonales de la police nationale existent…", choices: ["Dans les sept zones de défense, y compris Paris", "Dans les zones de défense métropolitaines, sauf la zone de Paris", "Seulement outre-mer", "Seulement dans les départements frontaliers"], answer: 1, explanation: "Le décret place une direction zonale dans chaque zone de défense et de sécurité métropolitaine, à l’exception de la zone de Paris, organisée autrement. Il y a bien sept zones : Paris, Nord, Ouest, Sud-Ouest, Sud, Sud-Est et Est." });
  q({ id: "i18", subject: "institution", theme: "missions", difficulty: "facile", type: "qcm", prompt: "Laquelle de ces missions figure à l’article R. 411-2 du code de la sécurité intérieure ?", choices: ["Le jugement des délits", "Le maintien de l’ordre public", "La gestion des prisons", "Le commandement de la gendarmerie"], answer: 1, explanation: "L’article R. 411-2 vise notamment la protection des personnes et des biens, la prévention, la police administrative, la constatation des infractions, le renseignement, le maintien de l’ordre, la coopération, le soutien et la formation. Juger et gérer les prisons relèvent de l’autorité judiciaire et de l’administration pénitentiaire." });
  q({ id: "i19", subject: "institution", theme: "missions", difficulty: "moyen", type: "qcm", prompt: "Un gardien de la paix titulaire qui n’est pas officier de police judiciaire est…", choices: ["Agent de police judiciaire adjoint", "Agent de police judiciaire", "Sans aucune qualité pénale", "Automatiquement officier de police judiciaire après un an"], answer: 1, explanation: "L’article 20 du code de procédure pénale fait des fonctionnaires actifs titulaires et stagiaires, lorsqu’ils ne sont pas OPJ, des agents de police judiciaire. Ils constatent les infractions et reçoivent des déclarations, sous la responsabilité d’un OPJ. Ils ne décident pas de la garde à vue." });
  q({ id: "i20", subject: "institution", theme: "missions", difficulty: "difficile", type: "qcm", prompt: "Pour qu’un fonctionnaire du CEA soit habilité OPJ, le code exige notamment…", choices: ["Deux ans d’ancienneté seulement", "Trente mois de services depuis le début de la formation initiale, dont six mois comme APJ, plus une désignation et l’habilitation du procureur général", "Le seul accord de son major", "Le diplôme de commissaire"], answer: 1, explanation: "L’article 16, 4°, soumet le CEA à une désignation par arrêté ministériel après avis d’une commission. L’habilitation du procureur général suppose en outre trente mois de services depuis le début de la formation, dont six mois en qualité d’APJ, dans un service inscrit sur la liste prévue. L’officier et le commissaire, eux, tiennent la qualité de leur corps, mais doivent aussi être habilités pour l’exercer." });
  q({ id: "i21", subject: "institution", theme: "missions", difficulty: "moyen", type: "qcm", prompt: "En droit commun, la garde à vue…", choices: ["Dure douze heures, sans prolongation", "Dure vingt-quatre heures et peut être prolongée une fois de vingt-quatre heures par le procureur de la République", "Est décidée par l’agent de police judiciaire", "Ne peut pas dépasser vingt-quatre heures, même en matière criminelle"], answer: 1, explanation: "Le placement est décidé par un OPJ. Le procureur est avisé dès le début. En droit commun, la mesure dure vingt-quatre heures et peut être prolongée une fois. Des régimes spéciaux existent pour certaines infractions : il serait faux de dire qu’aucune prolongation au-delà de quarante-huit heures n’est possible." });
  q({ id: "i22", subject: "institution", theme: "missions", difficulty: "facile", type: "qcm", prompt: "La police administrative a pour but principal…", choices: ["De juger les auteurs", "De prévenir les troubles à l’ordre public", "De prononcer la peine", "De diriger une information judiciaire"], answer: 1, explanation: "La police administrative prévient. Elle s’exerce sous l’autorité administrative. La police judiciaire constate les infractions déjà commises et recherche leurs auteurs, sous la direction des magistrats." });
  q({ id: "i23", subject: "institution", theme: "forces", difficulty: "facile", type: "qcm", prompt: "La gendarmerie nationale est…", choices: ["Une police municipale à la campagne", "Une force armée, placée sous le ministre de l’Intérieur pour son emploi", "Un service de la direction générale de la police nationale", "Une direction du ministère de la Justice"], answer: 1, explanation: "L’article L. 421-1 en fait une force armée. L’article L. 421-2 la place sous le ministre de l’Intérieur pour l’organisation, la gestion et l’emploi, le ministre des Armées conservant les missions militaires. Elle n’est pas une direction de la DGPN." });
  q({ id: "i24", subject: "institution", theme: "forces", difficulty: "moyen", type: "qcm", prompt: "Les agents de police municipale…", choices: ["Sont officiers de police judiciaire de droit commun", "Agissent sous l’autorité du maire et sont agents de police judiciaire adjoints", "Relèvent du directeur général de la police nationale", "Ont le statut militaire"], answer: 1, explanation: "L’article L. 511-1 du code de la sécurité intérieure les place sous l’autorité du maire, pour la prévention et la surveillance du bon ordre communal. Au pénal, ils sont APJA. Ils ne sont ni fonctionnaires de la police nationale ni militaires." });
  q({ id: "i25", subject: "institution", theme: "forces", difficulty: "difficile", type: "qcm", prompt: "La répartition du territoire entre police et gendarmerie…", choices: ["Donne automatiquement toutes les villes à la police et toutes les campagnes à la gendarmerie", "Résulte d’un zonage. La loi destine particulièrement la gendarmerie au rural, au périurbain et aux voies de communication", "Est choisie chaque année par le maire", "A disparu en 2009"], answer: 1, explanation: "La formule « ville = police, campagne = gendarmerie » est trop absolue. La compétence vient d’un zonage. L’article L. 421-1 dit que la gendarmerie est destinée à la sécurité publique particulièrement dans les zones rurales et périurbaines et sur les voies de communication. Le transfert de la gendarmerie vers l’Intérieur, en 2009, n’a pas supprimé ce partage." });
  q({ id: "i26", subject: "institution", theme: "ministere", difficulty: "facile", type: "qcm", prompt: "De qui relève la police nationale ?", choices: ["Du ministre de la Justice, sans exception", "Du ministre de l’Intérieur, sous réserve des règles de la police judiciaire", "Du maire", "Du ministre des Armées"], answer: 1, explanation: "L’article L. 411-1 place la police nationale sous le ministre de l’Intérieur, tout en réservant les dispositions du code de procédure pénale sur la police judiciaire. Le ministère de la Justice dirige l’enquête judiciaire, il n’administre pas les corps de la police." });
  q({ id: "i27", subject: "institution", theme: "ministere", difficulty: "moyen", type: "qcm", prompt: "Le préfet de police de Paris…", choices: ["Est le grade situé au-dessus du commissaire général", "Est un préfet, qui a autorité sur la police de Paris et de la petite couronne, sans être un grade de policier", "Commande la gendarmerie mobile", "Est élu par les fonctionnaires de police"], answer: 1, explanation: "Le préfet de police dirige la préfecture de police. Il n’appartient pas aux corps actifs. Son autorité ne transforme pas sa fonction en grade. Le grade le plus élevé reste celui de commissaire général." });
  q({ id: "i28", subject: "institution", theme: "ministere", difficulty: "difficile", type: "qcm", prompt: "Quel code régit la garde à vue et les qualités d’OPJ ?", choices: ["Le code de la sécurité intérieure seulement", "Le code de procédure pénale", "Le code général des collectivités territoriales", "Le code de la défense"], answer: 1, explanation: "Le code de la sécurité intérieure organise l’institution, les missions et la déontologie. Le code de procédure pénale organise l’enquête, les articles 16, 20 et 21, et la garde à vue. Le code pénal définit les infractions et les peines." });

  [
    ["g01", "grades", "Ordre du CEA ?", "Gardien de la paix, brigadier-chef, major.", "Trois grades seulement depuis le 1er août 2023. Ni brigadier, ni sous-brigadier dans cette liste."],
    ["g02", "grades", "Ordre du corps de commandement ?", "Capitaine, commandant, commandant divisionnaire.", "Lieutenant est l’appellation du capitaine pendant quatre ans, pas un quatrième grade."],
    ["g03", "grades", "Ordre du corps de conception et de direction ?", "Commissaire, commissaire divisionnaire, commissaire général.", "Le commissaire général est le grade le plus élevé de la police nationale."],
    ["g04", "grades", "Galon lézarde double argenté.", "Gardien de la paix titulaire.", "Le stagiaire n’a qu’une bande. Le sous-brigadier, simple appellation, en a trois."],
    ["g05", "grades", "Un galon argenté traversé d’une raie rouge, sans soutache.", "Brigadier-chef.", "Le major ajoute une soutache au-dessus du même galon. L’ancien brigadier avait ce galon en or."],
    ["g06", "grades", "Deux galons argentés.", "Capitaine pendant ses quatre années d’appellation « lieutenant ».", "Après ces quatre années, le même grade de capitaine porte trois galons."],
    ["g07", "grades", "Quatre galons argentés, sans diamant.", "Commandant de police.", "Le diamant or ajoute le grade de commandant divisionnaire. Le diamant argent désigne l’emploi fonctionnel."],
    ["g08", "grades", "Branche de chêne ou étoiles ?", "Branche de chêne pour les commissaires.", "Cinq feuilles et un gland pour le commissaire. Les étoiles ne décrivent pas ces grades."],
    ["g09", "grades", "Contrôleur général : grade ou emploi ?", "Emploi, pourvu par détachement.", "On peut y nommer un commissaire divisionnaire du 5e échelon, sous condition de mobilité, ou un commissaire général."],
    ["g10", "grades", "Qui est au-dessus des grades ?", "Les emplois : contrôleur général, inspecteur général, directeur des services actifs, directeur général.", "Ils se succèdent dans cet ordre d’emplois. Ils ne s’intercalent pas entre les commissaires."]
  ].forEach(function (row) {
    carte({ id: row[0], deck: "grades", tag: "Grades", front: row[2], back: row[3], explain: row[4] });
  });

  [
    ["c01", "DGPN", "Sous quelle autorité ?", "Le ministre de l’Intérieur, réserve faite de la police judiciaire.", "Article L. 411-1 du code de la sécurité intérieure."],
    ["c02", "Directions", "DNPJ, DNSP, DNPAF : nationale ou centrale ?", "Directions nationales.", "L’exception qui reste « centrale » est la direction des CRS."],
    ["c03", "Directions", "Où est la DGSI ?", "Auprès du ministre de l’Intérieur, hors de la DGPN.", "Le renseignement territorial, lui, est la DNRT, à l’intérieur de la police nationale."],
    ["c04", "Territoire", "Pas de DDPN dans quels départements ?", "Paris, Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne.", "Ce ressort est celui de la préfecture de police."],
    ["c05", "Territoire", "Quel échelon a succédé à la CSP ?", "La circonscription de police nationale.", "CSP voulait dire circonscription de sécurité publique."],
    ["c06", "Missions", "Qui décide d’une garde à vue ?", "Un officier de police judiciaire, sous le contrôle du procureur.", "L’APJ constate et seconde. Il ne décide pas du placement."],
    ["c07", "Missions", "Durée de droit commun de la garde à vue ?", "24 heures, renouvelables une fois 24 heures.", "La prolongation de droit commun est autorisée par le procureur de la République."],
    ["c08", "Forces", "Statut de la gendarmerie ?", "Force armée, emploi sous le ministre de l’Intérieur.", "Le ministre des Armées conserve les missions militaires."],
    ["c09", "Forces", "La police municipale dépend de qui ?", "Du maire.", "Ses agents sont APJA, compétents sur la commune."],
    ["c10", "Ministère", "Quel code pour l’enquête ?", "Le code de procédure pénale.", "Le code de la sécurité intérieure organise l’institution. Le code pénal définit les infractions."]
  ].forEach(function (row) {
    carte({ id: row[0], deck: "institution", tag: row[1], front: row[2], back: row[3], explain: row[4] });
  });

  [
    ["g11", "grades", "Trois galons argentés.", "Capitaine, après les quatre années d’appellation lieutenant.", "Le grade n’a pas changé : seuls le titre et le galon passent de deux à trois."],
    ["g12", "grades", "Galon à raie rouge plus une soutache.", "Major de police.", "C’est le grade le plus élevé du corps d’encadrement et d’application."],
    ["g13", "grades", "Le responsable d’unité locale de police est-il un grade ?", "Non, c’est un emploi fonctionnel.", "L’appellation reste major. L’insigne ajoute un losange au contour blanc."],
    ["g14", "grades", "Fond bleu police, sans galon.", "Élève gardien de la paix.", "Le stagiaire, lui, porte un galon lézarde simple."],
    ["g15", "grades", "Diamant argent sur quatre galons.", "Commandant divisionnaire fonctionnel, qui est un emploi.", "Le grade de commandant divisionnaire porte un diamant or."],
    ["g16", "grades", "Cinq pointes de diamant argent.", "Directeur général de la police nationale.", "C’est un emploi nommé en conseil des ministres, pas un grade du corps."]
  ].forEach(function (row) {
    carte({ id: row[0], deck: "grades", tag: "Grades", front: row[2], back: row[3], explain: row[4] });
  });

  [
    ["c11", "Directions", "Que fait l’académie de police ?", "Elle recrute et elle forme.", "Elle a succédé à la direction centrale du recrutement et de la formation."],
    ["c12", "Directions", "Que veut dire RAID ?", "Recherche, assistance, intervention, dissuasion.", "C’est une unité rattachée à la direction générale, pas un grade."],
    ["c13", "Territoire", "Y a-t-il une direction zonale à Paris ?", "Non. La zone de Paris est organisée à part.", "Les directions zonales existent dans les autres zones de défense métropolitaines."],
    ["c14", "Missions", "Le policier adjoint est-il OPJ ?", "Non. Il est agent de police judiciaire adjoint.", "Article 21, 1° ter, du code de procédure pénale."],
    ["c15", "Missions", "Un APJ peut-il décider une garde à vue ?", "Non.", "Il seconde l’OPJ, constate les infractions et reçoit des déclarations."],
    ["c16", "Institution", "L’IGPN est-elle un grade ?", "Non. C’est l’inspection générale, un service de contrôle.", "Ne pas la confondre avec l’emploi d’inspecteur général."]
  ].forEach(function (row) {
    carte({ id: row[0], deck: "institution", tag: row[1], front: row[2], back: row[3], explain: row[4] });
  });
})(typeof window !== "undefined" ? window : globalThis);
