export interface Tome {
  id: string;
  number: number;
  title: {
    fr: string;
    en: string;
  };
  year: string;
  theme: {
    fr: string;
    en: string;
  };
  summary: {
    fr: string;
    en: string;
  };
  keyIdeas: {
    fr: string[];
    en: string[];
  };
  keyQuotes: {
    fr: string;
    en: string;
  }[];
  whyMatters: {
    fr: string;
    en: string;
  };
  quiz: {
    question: {
      fr: string;
      en: string;
    };
    options: {
      fr: string[];
      en: string[];
    };
    correct: number;
  }[];
  readingLevel: {
    fr: string;
    en: string;
  };
  readingTime: string;
  status: 'available' | 'coming' | 'digitizing';
  statusLabel: {
    fr: string;
    en: string;
  };
  fullTextLink?: string;
  color: string;
}

export const tomesData: Tome[] = [
  {
    id: 'tome-1',
    number: 1,
    title: {
      fr: 'L\'Afrique en Marche — Tome I',
      en: 'Africa on the March — Volume I'
    },
    year: '1958–1959',
    theme: {
      fr: 'Indépendance et souveraineté',
      en: 'Independence and sovereignty'
    },
    summary: {
      fr: 'Ce premier tome couvre la période fondatrice de l\'indépendance guinéenne. Sékou Touré y articule les bases idéologiques du nouveau État : refus de la Communauté française, construction d\'une souveraineté populaire et définition d\'une ligne politique originale entre Est et Ouest. Les textes montrent comment la Guinée, seule parmi les colonies françaises d\'Afrique noire, a choisi la voie de l\'indépendance totale, assumant les conséquences économiques et diplomatiques de ce choix courageux.',
      en: 'This first volume covers the founding period of Guinean independence. Sékou Touré articulates the ideological foundations of the new State: refusal of the French Community, construction of popular sovereignty and definition of an original political line between East and West. The texts show how Guinea, alone among French colonies in Black Africa, chose the path of total independence, assuming the economic and diplomatic consequences of this courageous choice.'
    },
    keyIdeas: {
      fr: [
        'L\'indépendance n\'est pas négociable : elle doit être totale ou ne pas être',
        'La souveraineté populaire passe par l\'émancipation économique et culturelle',
        'Le non-alignement comme stratégie diplomatique face aux blocs Est-Ouest'
      ],
      en: [
        'Independence is not negotiable: it must be total or not be at all',
        'Popular sovereignty passes through economic and cultural emancipation',
        'Non-alignment as a diplomatic strategy facing the East-West blocs'
      ]
    },
    keyQuotes: [
      {
        fr: 'Nous préférons la Pauvreté dans la Liberté à la Richesse dans l\'esclavage.',
        en: 'We prefer poverty in freedom to riches in slavery.'
      }
    ],
    whyMatters: {
      fr: 'En 2026, alors que de nouvelles formes de dépendance économique pèsent sur l\'Afrique (dette, accords de libre-échange déséquilibrés), ce tome rappelle que l\'indépendance politique sans souveraineté économique reste incomplète.',
      en: 'In 2026, as new forms of economic dependence weigh on Africa (debt, unbalanced free trade agreements), this volume reminds us that political independence without economic sovereignty remains incomplete.'
    },
    quiz: [
      {
        question: {
          fr: 'Quelle date marque le vote du « Non » à la Communauté française ?',
          en: 'What date marks the "No" vote to the French Community?'
        },
        options: {
          fr: ['25 août 1958', '28 septembre 1958', '2 octobre 1958'],
          en: ['August 25, 1958', 'September 28, 1958', 'October 2, 1958']
        },
        correct: 1
      }
    ],
    readingLevel: {
      fr: 'Lycée / Université',
      en: 'High School / University'
    },
    readingTime: '4 min',
    status: 'available',
    statusLabel: {
      fr: 'Disponible',
      en: 'Available'
    },
    color: '#8B6914'
  },
  {
    id: 'tome-2',
    number: 2,
    title: {
      fr: 'L\'Afrique en Marche — Tome II',
      en: 'Africa on the March — Volume II'
    },
    year: '1959–1960',
    theme: {
      fr: 'Construction nationale et diplomatie',
      en: 'Nation-building and diplomacy'
    },
    summary: {
      fr: 'Les premiers pas de la Guinée indépendante sur la scène internationale. Sékou Touré développe une diplomatie active pour compenser le blocus français : tournées en Afrique, en Europe de l\'Est, en Asie et aux Amériques. En parallèle, il pose les jalons de la construction nationale : réforme administrative, éducation de masse, et création des structures du Parti Démocratique de Guinée comme colonne vertébrale de l\'État.',
      en: 'The first steps of independent Guinea on the international scene. Sékou Touré develops active diplomacy to compensate for the French blockade: tours in Africa, Eastern Europe, Asia and the Americas. In parallel, he lays the foundations of nation-building: administrative reform, mass education, and creation of PDG structures as the backbone of the State.'
    },
    keyIdeas: {
      fr: [
        'La diplomatie comme arme de survie face à l\'isolement',
        'L\'État-Parti : une organisation politique unique au service du développement',
        'L\'éducation comme levier prioritaire de la libération'
      ],
      en: [
        'Diplomacy as a weapon of survival against isolation',
        'The Party-State: a unique political organization at the service of development',
        'Education as the priority lever of liberation'
      ]
    },
    keyQuotes: [
      {
        fr: 'L\'Afrique ne demande pas la charité, elle réclame justice et respect.',
        en: 'Africa does not ask for charity, it demands justice and respect.'
      }
    ],
    whyMatters: {
      fr: 'À l\'ère des BRICS et de la recherche de nouveaux partenariats par les pays africains, ce tome illustre comment un petit pays peut diversifier ses alliances et préserver son autonomie décisionnelle.',
      en: 'In the era of BRICS and the search for new partnerships by African countries, this volume illustrates how a small country can diversify its alliances and preserve its decision-making autonomy.'
    },
    quiz: [
      {
        question: {
          fr: 'Quel pays impose un blocus économique à la Guinée après 1958 ?',
          en: 'Which country imposes an economic blockade on Guinea after 1958?'
        },
        options: {
          fr: ['Les États-Unis', 'La France', 'Le Royaume-Uni'],
          en: ['The United States', 'France', 'The United Kingdom']
        },
        correct: 1
      }
    ],
    readingLevel: {
      fr: 'Lycée / Université',
      en: 'High School / University'
    },
    readingTime: '4 min',
    status: 'available',
    statusLabel: {
      fr: 'Disponible',
      en: 'Available'
    },
    color: '#6B8E23'
  },
  {
    id: 'tome-3',
    number: 3,
    title: {
      fr: 'L\'Afrique en Marche — Tome III',
      en: 'Africa on the March — Volume III'
    },
    year: '1960–1961',
    theme: {
      fr: 'Panafricanisme et unité africaine',
      en: 'Pan-Africanism and African unity'
    },
    summary: {
      fr: 'Ce tome développe la vision panafricaine de Sékou Touré dans la période de formation de l\'Organisation de l\'Unité Africaine (OUA) en 1963. Il analyse les tensions entre l\'unité politique africaine revendiquée par le « Casablanca Group » (Ghana, Guinée, Mali) et l\'approche plus prudente du « Monrovia Group ». Touré plaide pour une intégration politique rapide contre le régionalisme économique.',
      en: 'This volume develops Sékou Touré\'s pan-African vision during the formation period of the Organization of African Unity (OAU) in 1963. It analyzes the tensions between the African political unity claimed by the "Casablanca Group" (Ghana, Guinea, Mali) and the more cautious approach of the "Monrovia Group". Touré advocates for rapid political integration against economic regionalism.'
    },
    keyIdeas: {
      fr: [
        'L\'unité politique comme préalable à tout développement africain',
        'Le panafricanisme n\'est pas une utopie mais une nécessité historique',
        'Les divisions coloniales héritées doivent être dépassées par la solidarité continentale'
      ],
      en: [
        'Political unity as a prerequisite for all African development',
        'Pan-Africanism is not a utopia but a historical necessity',
        'Inherited colonial divisions must be overcome by continental solidarity'
      ]
    },
    keyQuotes: [
      {
        fr: 'L\'unité de l\'Afrique, c\'est le pouvoir de 250 millions d\'hommes animés d\'une même volonté.',
        en: 'The unity of Africa is the power of 250 million people driven by a common will.'
      }
    ],
    whyMatters: {
      fr: 'Avec la ZLEC (Zone de Libre-Échange Continentale Africaine) et les défis sécuritaires transfrontaliers, ce tome montre que l\'intégration africaine reste un chantier inachevé mais incontournable.',
      en: 'With the AfCFTA (African Continental Free Trade Zone) and cross-border security challenges, this volume shows that African integration remains an unfinished but unavoidable project.'
    },
    quiz: [
      {
        question: {
          fr: 'Quelle organisation est créée en 1963 pour promouvoir l\'unité africaine ?',
          en: 'Which organization was created in 1963 to promote African unity?'
        },
        options: {
          fr: ['La CEDEAO', 'L\'OUA', 'L\'Union Africaine'],
          en: ['ECOWAS', 'OAU', 'African Union']
        },
        correct: 1
      }
    ],
    readingLevel: {
      fr: 'Lycée / Université',
      en: 'High School / University'
    },
    readingTime: '4 min',
    status: 'available',
    statusLabel: {
      fr: 'Disponible',
      en: 'Available'
    },
    color: '#CD853F'
  },
  {
    id: 'tome-4',
    number: 4,
    title: {
      fr: 'L\'Afrique en Marche — Tome IV',
      en: 'Africa on the March — Volume IV'
    },
    year: '1961–1962',
    theme: {
      fr: 'Socialisme africain et développement',
      en: 'African socialism and development'
    },
    summary: {
      fr: 'Sékou Touré définit ici sa doctrine du « socialisme africain », distinct du marxisme orthodoxe soviétique et du capitalisme occidental. Il théorise une voie guinéenne fondée sur la tradition communautaire africaine, la participation populaire et la planification économique. Le tome aborde les premiers plans quinquennaux et les tentatives d\'industrialisation rurale via les Comités Révolutionnaires.',
      en: 'Sékou Touré defines his doctrine of "African socialism", distinct from Soviet orthodox Marxism and Western capitalism. He theorizes a Guinean path based on African communal tradition, popular participation and economic planning. The volume addresses the first five-year plans and attempts at rural industrialization through Revolutionary Committees.'
    },
    keyIdeas: {
      fr: [
        'Le socialisme africain puise ses racines dans les structures communautaires précoloniales',
        'Le développement doit être endogène et participatif, pas importé d\'ailleurs',
        'La planification économique est nécessaire mais doit s\'adapter aux réalités locales'
      ],
      en: [
        'African socialism draws its roots from pre-colonial communal structures',
        'Development must be endogenous and participatory, not imported from elsewhere',
        'Economic planning is necessary but must adapt to local realities'
      ]
    },
    keyQuotes: [
      {
        fr: 'Notre socialisme n\'est pas une importation, c\'est une réalisation de notre propre histoire.',
        en: 'Our socialism is not an import, it is an achievement of our own history.'
      }
    ],
    whyMatters: {
      fr: 'Les débats actuels sur le « capitalisme africain » et les modèles de développement endogènes retrouvent des échos saisissants dans les analyses de ce tome sur l\'adaptation des modèles économiques aux réalités africaines.',
      en: 'Current debates on "African capitalism" and endogenous development models find striking echoes in this volume\'s analysis of adapting economic models to African realities.'
    },
    quiz: [
      {
        question: {
          fr: 'Quel concept distingue le socialisme de Sékou Touré du marxisme soviétique ?',
          en: 'What concept distinguishes Touré\'s socialism from Soviet Marxism?'
        },
        options: {
          fr: ['La dictature du prolétariat', 'Les racines communautaires africaines', 'L\'abolition de la propriété privée'],
          en: ['The dictatorship of the proletariat', 'African communal roots', 'The abolition of private property']
        },
        correct: 1
      }
    ],
    readingLevel: {
      fr: 'Université',
      en: 'University'
    },
    readingTime: '5 min',
    status: 'coming',
    statusLabel: {
      fr: 'Prochainement',
      en: 'Coming soon'
    },
    color: '#4682B4'
  },
  {
    id: 'tome-5',
    number: 5,
    title: {
      fr: 'L\'Afrique en Marche — Tome V',
      en: 'Africa on the March — Volume V'
    },
    year: '1962–1963',
    theme: {
      fr: 'Culture et révolution',
      en: 'Culture and revolution'
    },
    summary: {
      fr: 'La dimension culturelle de la révolution guinéenne est au centre de ce tome. Sékou Touré développe sa célèbre thèse de la « révolution culturelle » comme condition préalable à toute transformation politique et économique durable. Il analyse le rôle des artistes, des écrivains et des médias traditionnels (griots) dans la construction d\'une conscience nationale. Les Arts Palestra et la Journée Culturelle sont théorisés ici.',
      en: 'The cultural dimension of the Guinean revolution is at the center of this volume. Sékou Touré develops his famous thesis of the "cultural revolution" as a prerequisite for any lasting political and economic transformation. He analyzes the role of artists, writers and traditional media (griots) in building national consciousness. The Arts Palestra and Cultural Day are theorized here.'
    },
    keyIdeas: {
      fr: [
        'La colonisation a dépossédé l\'Afrique de sa culture autant que de ses ressources',
        'Une révolution politique sans révolution culturelle reste superficielle',
        'L\'artiste africain doit être un combattant de la libération mentale'
      ],
      en: [
        'Colonization dispossessed Africa of its culture as much as its resources',
        'A political revolution without a cultural revolution remains superficial',
        'The African artist must be a fighter of mental liberation'
      ]
    },
    keyQuotes: [
      {
        fr: 'La culture est le bien suprême de l\'humanité et elle est le bien commun à tous les hommes.',
        en: 'Culture is the supreme good of humanity and it is the common good of all people.'
      }
    ],
    whyMatters: {
      fr: 'Dans l\'ère de la globalisation culturelle et des débats sur la décolonisation des savoirs, ce tome offre un cadre théorique puissant pour penser la place de la culture africaine contemporaine.',
      en: 'In the era of cultural globalization and debates on the decolonization of knowledge, this volume offers a powerful theoretical framework for thinking about the place of contemporary African culture.'
    },
    quiz: [
      {
        question: {
          fr: 'Quel rôle attribue Sékou Touré aux artistes dans la révolution ?',
          en: 'What role does Sékou Touré assign to artists in the revolution?'
        },
        options: {
          fr: ['Des décorateurs du régime', 'Des combattants de la libération mentale', 'Des divertisseurs du peuple'],
          en: ['Decorators of the regime', 'Fighters of mental liberation', 'Entertainers of the people']
        },
        correct: 1
      }
    ],
    readingLevel: {
      fr: 'Lycée / Université',
      en: 'High School / University'
    },
    readingTime: '4 min',
    status: 'coming',
    statusLabel: {
      fr: 'Prochainement',
      en: 'Coming soon'
    },
    color: '#9370DB'
  },
  {
    id: 'tome-6',
    number: 6,
    title: {
      fr: 'L\'Afrique en Marche — Tome VI',
      en: 'Africa on the March — Volume VI'
    },
    year: '1963–1964',
    theme: {
      fr: 'Politique extérieure et non-alignement',
      en: 'Foreign policy and non-alignment'
    },
    summary: {
      fr: 'Ce tome analyse la diplomatie guinéenne dans la Guerre froide. Sékou Touré refuse de choisir un camp et développe une politique de non-alignement active. Il critique à la fois l\'impérialisme occidental et les dérives autoritaires de certains régimes socialistes. Les textes couvrent la crise congolaise, la création de l\'OUA, et les relations avec les nouveaux États africains et asiatiques.',
      en: 'This volume analyzes Guinean diplomacy during the Cold War. Sékou Touré refuses to choose a side and develops an active non-alignment policy. He criticizes both Western imperialism and the authoritarian excesses of some socialist regimes. The texts cover the Congolese crisis, the creation of the OAU, and relations with new African and Asian states.'
    },
    keyIdeas: {
      fr: [
        'Le non-alignement n\'est pas la neutralité, c\'est une position politique active',
        'L\'Afrique doit éviter de devenir un champ de bataille des puissances étrangères',
        'La solidarité afro-asiatique comme force de transformation mondiale'
      ],
      en: [
        'Non-alignment is not neutrality, it is an active political position',
        'Africa must avoid becoming a battlefield for foreign powers',
        'Afro-Asian solidarity as a force for global transformation'
      ]
    },
    keyQuotes: [
      {
        fr: 'Nous ne sommes ni de l\'Est ni de l\'Ouest, nous sommes du Sud et pour l\'humanité.',
        en: 'We are neither East nor West, we are from the South and for humanity.'
      }
    ],
    whyMatters: {
      fr: 'À l\'heure où le multilatéralisme est en crise et où de nouvelles guerres froides émergent, ce tome offre des réflexions précieuses sur la souveraineté diplomatique des petites nations.',
      en: 'At a time when multilateralism is in crisis and new cold wars are emerging, this volume offers precious reflections on the diplomatic sovereignty of small nations.'
    },
    quiz: [
      {
        question: {
          fr: 'Quelle organisation est créée en 1963 pour l\'unité africaine ?',
          en: 'Which organization was created in 1963 for African unity?'
        },
        options: {
          fr: ['La CEDEAO', 'L\'OUA', 'L\'Union Africaine'],
          en: ['ECOWAS', 'OAU', 'African Union']
        },
        correct: 1
      }
    ],
    readingLevel: {
      fr: 'Université',
      en: 'University'
    },
    readingTime: '5 min',
    status: 'coming',
    statusLabel: {
      fr: 'Prochainement',
      en: 'Coming soon'
    },
    color: '#2E8B57'
  },
  {
    id: 'tome-7',
    number: 7,
    title: {
      fr: 'L\'Afrique en Marche — Tome VII',
      en: 'Africa on the March — Volume VII'
    },
    year: '1964–1965',
    theme: {
      fr: 'Économie et autosuffisance',
      en: 'Economy and self-sufficiency'
    },
    summary: {
      fr: 'Les défis économiques de la Guinée sont ici analysés avec lucidité. Sékou Touré aborde les échecs et réussites des premières politiques agricoles, les tentatives de collectivisation, et le rôle des coopératives. Il théorise l\'autosuffisance alimentaire comme objectif stratégique et critique la dépendance aux importations alimentaires comme une forme de néocolonialisme.',
      en: 'The economic challenges of Guinea are analyzed here with lucidity. Sékou Touré addresses the failures and successes of the first agricultural policies, attempts at collectivization, and the role of cooperatives. He theorizes food self-sufficiency as a strategic objective and criticizes dependence on food imports as a form of neocolonialism.'
    },
    keyIdeas: {
      fr: [
        'L\'autosuffisance alimentaire est un impératif de souveraineté nationale',
        'La collectivisation doit s\'adapter aux structures villageoises traditionnelles',
        'Le développement rural est la base de toute industrialisation viable'
      ],
      en: [
        'Food self-sufficiency is an imperative of national sovereignty',
        'Collectivization must adapt to traditional village structures',
        'Rural development is the basis of all viable industrialization'
      ]
    },
    keyQuotes: [
      {
        fr: 'Un peuple qui ne produit pas ce qu\'il mange dépend de celui qui le nourrit.',
        en: 'A people that does not produce what it eats depends on those who feed it.'
      }
    ],
    whyMatters: {
      fr: 'Avec la crise alimentaire mondiale et le retour de l\'agriculture locale comme priorité, ce tome interroge les politiques agricoles africaines contemporaines sur leur capacité à garantir la souveraineté alimentaire.',
      en: 'With the global food crisis and the return of local agriculture as a priority, this volume questions contemporary African agricultural policies on their ability to guarantee food sovereignty.'
    },
    quiz: [
      {
        question: {
          fr: 'Quel objectif économique Sékou Touré considère comme stratégique ?',
          en: 'What economic objective does Sékou Touré consider strategic?'
        },
        options: {
          fr: ['L\'industrialisation rapide', 'L\'autosuffisance alimentaire', 'L\'exportation de matières premières'],
          en: ['Rapid industrialization', 'Food self-sufficiency', 'Export of raw materials']
        },
        correct: 1
      }
    ],
    readingLevel: {
      fr: 'Lycée / Université',
      en: 'High School / University'
    },
    readingTime: '4 min',
    status: 'coming',
    statusLabel: {
      fr: 'Prochainement',
      en: 'Coming soon'
    },
    color: '#DAA520'
  },
  {
    id: 'tome-8',
    number: 8,
    title: {
      fr: 'L\'Afrique en Marche — Tome VIII',
      en: 'Africa on the March — Volume VIII'
    },
    year: '1965–1966',
    theme: {
      fr: 'Jeunesse, éducation et formation',
      en: 'Youth, education and training'
    },
    summary: {
      fr: 'L\'avenir de l\'Afrique passe par sa jeunesse : c\'est le credo de ce tome. Sékou Touré développe une philosophie de l\'éducation fondée sur la décolonisation des esprits, la formation technique et l\'engagement politique des jeunes. Il théorise les Brigades de Production et les écoles révolutionnaires comme espaces de formation du « nouvel homme africain ».',
      en: 'The future of Africa passes through its youth: this is the credo of this volume. Sékou Touré develops a philosophy of education based on the decolonization of minds, technical training and the political engagement of young people. He theorizes Production Brigades and revolutionary schools as training grounds for the "new African man".'
    },
    keyIdeas: {
      fr: [
        'L\'éducation doit décoloniser les esprits avant d\'instruire',
        'La formation technique et l\'engagement politique doivent aller de pair',
        'La jeunesse africaine est le fer de lance de la révolution'
      ],
      en: [
        'Education must decolonize minds before instructing',
        'Technical training and political engagement must go hand in hand',
        'African youth is the spearhead of the revolution'
      ]
    },
    keyQuotes: [
      {
        fr: 'Donnez-nous des jeunes conscients et nous aurons une nation forte.',
        en: 'Give us conscious youth and we will have a strong nation.'
      }
    ],
    whyMatters: {
      fr: 'Face au chômage des jeunes et à la crise de l\'enseignement supérieur africain, ce tome pose des questions brûlantes sur la pertinence des curricula et le lien entre formation et développement national.',
      en: 'Faced with youth unemployment and the crisis of African higher education, this volume raises burning questions about the relevance of curricula and the link between training and national development.'
    },
    quiz: [
      {
        question: {
          fr: 'Quel type d\'école Sékou Touré théorise pour former le « nouvel homme » ?',
          en: 'What type of school does Sékou Touré theorize to form the "new man"?'
        },
        options: {
          fr: ['Les écoles coloniales', 'Les écoles révolutionnaires', 'Les écoles religieuses'],
          en: ['Colonial schools', 'Revolutionary schools', 'Religious schools']
        },
        correct: 1
      }
    ],
    readingLevel: {
      fr: 'Lycée',
      en: 'High School'
    },
    readingTime: '3 min',
    status: 'coming',
    statusLabel: {
      fr: 'Prochainement',
      en: 'Coming soon'
    },
    color: '#20B2AA'
  },
  {
    id: 'tome-9',
    number: 9,
    title: {
      fr: 'L\'Afrique en Marche — Tome IX',
      en: 'Africa on the March — Volume IX'
    },
    year: '1966–1967',
    theme: {
      fr: 'Démocratie populaire et institutions',
      en: 'Popular democracy and institutions'
    },
    summary: {
      fr: 'Ce tome théorise le système politique guinéen : la démocratie populaire par le bas, les pouvoirs des Comités Révolutionnaires, le rôle unique du PDG comme interface entre l\'État et la société. Sékou Touré y défend son modèle contre les critiques libérales occidentales et propose une démocratie de participation directe contre la démocratie représentative importée.',
      en: 'This volume theorizes the Guinean political system: popular democracy from below, the powers of Revolutionary Committees, the unique role of the PDG as an interface between the State and society. Sékou Touré defends his model against Western liberal criticism and proposes a direct participation democracy against imported representative democracy.'
    },
    keyIdeas: {
      fr: [
        'La démocratie populaire fonctionne par la participation directe, pas seulement les élections',
        'Les Comités Révolutionnaires sont les cellules de base du pouvoir citoyen',
        'Le Parti-État assure la cohérence entre la volonté populaire et l\'action gouvernementale'
      ],
      en: [
        'Popular democracy works through direct participation, not just elections',
        'Revolutionary Committees are the basic cells of citizen power',
        'The Party-State ensures coherence between popular will and government action'
      ]
    },
    keyQuotes: [
      {
        fr: 'La démocratie n\'est pas un régime importé, c\'est une pratique quotidienne du peuple.',
        en: 'Democracy is not an imported regime, it is a daily practice of the people.'
      }
    ],
    whyMatters: {
      fr: 'Les débats contemporains sur la démocratie en Afrique, entre démocratie libérale et participation citoyenne, trouvent dans ce tome des arguments théoriques souvent oubliés sur la légitimité des formes politiques endogènes.',
      en: 'Contemporary debates on democracy in Africa, between liberal democracy and citizen participation, find in this volume theoretical arguments often forgotten about the legitimacy of endogenous political forms.'
    },
    quiz: [
      {
        question: {
          fr: 'Quelle structure représente la cellule de base du pouvoir citoyen selon Touré ?',
          en: 'What structure represents the basic cell of citizen power according to Touré?'
        },
        options: {
          fr: ['Le Parlement', 'Les Comités Révolutionnaires', 'La Cour suprême'],
          en: ['Parliament', 'Revolutionary Committees', 'Supreme Court']
        },
        correct: 1
      }
    ],
    readingLevel: {
      fr: 'Université',
      en: 'University'
    },
    readingTime: '5 min',
    status: 'digitizing',
    statusLabel: {
      fr: 'En numérisation',
      en: 'Being digitized'
    },
    color: '#B22222'
  },
  {
    id: 'tome-10',
    number: 10,
    title: {
      fr: 'L\'Afrique en Marche — Tome X',
      en: 'Africa on the March — Volume X'
    },
    year: '1967–1968',
    theme: {
      fr: 'Synthèse politique et prospective',
      en: 'Political synthesis and foresight'
    },
    summary: {
      fr: 'Le dixième tome offre une synthèse des neuf précédents et ouvre des perspectives pour l\'avenir. Sékou Touré y fait le bilan de dix ans d\'indépendance avec une lucidité critique : succès, échecs, erreurs et leçons. Il redéfinit les priorités pour la décennie à venir et affirme que la révolution guinéenne est irréversible malgré les difficultés. Ce tome est considéré comme le plus complet et le plus accessible.',
      en: 'The tenth volume offers a synthesis of the previous nine and opens perspectives for the future. Sékou Touré takes stock of ten years of independence with critical lucidity: successes, failures, mistakes and lessons. He redefines priorities for the coming decade and affirms that the Guinean revolution is irreversible despite the difficulties. This volume is considered the most complete and most accessible.'
    },
    keyIdeas: {
      fr: [
        'Bilan critique de dix ans : succès, échecs et leçons apprises',
        'La révolution est un processus permanent, pas un événement ponctuel',
        'L\'avenir de l\'Afrique dépend de sa capacité à s\'auto-déterminer'
      ],
      en: [
        'Critical assessment of ten years: successes, failures and lessons learned',
        'Revolution is a permanent process, not a one-time event',
        'The future of Africa depends on its capacity for self-determination'
      ]
    },
    keyQuotes: [
      {
        fr: 'La Révolution ne s\'importe ni ne se donne en cadeau. Elle est une réalité vivante.',
        en: 'Revolution is neither imported nor given as a gift. It is a living reality.'
      }
    ],
    whyMatters: {
      fr: 'Ce tome de synthèse reste particulièrement pertinent pour comprendre les cycles de gouvernance africaine et la nécessité d\'évaluations honnêtes des politiques publiques nationales.',
      en: 'This synthesis volume remains particularly relevant for understanding African governance cycles and the need for honest evaluations of national public policies.'
    },
    quiz: [
      {
        question: {
          fr: 'Quelle vision de la révolution Sékou Touré défend-il dans ce tome ?',
          en: 'What vision of revolution does Sékou Touré defend in this volume?'
        },
        options: {
          fr: ['Un événement ponctuel', 'Un processus permanent et vivant', 'Une importation étrangère'],
          en: ['A one-time event', 'A permanent and living process', 'A foreign import']
        },
        correct: 1
      }
    ],
    readingLevel: {
      fr: 'Lycée / Université',
      en: 'High School / University'
    },
    readingTime: '4 min',
    status: 'available',
    statusLabel: {
      fr: 'Disponible',
      en: 'Available'
    },
    color: '#8B6914'
  }
];
