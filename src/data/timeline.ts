export interface TimelineEvent {
  year: string;
  fr: string;
  en: string;
  context?: {
    fr: string;
    en: string;
  };
  quote?: string;
  tomeLink?: string;
}

export const timelineData: TimelineEvent[] = [
  {
    year: '1922',
    fr: 'Naissance à Faranah, Guinée française',
    en: 'Born in Faranah, French Guinea',
    context: {
      fr: 'La Guinée est une colonie française depuis 1891. L\'Afrique occidentale française (AOF) regroupe 8 colonies sous administration française.',
      en: 'Guinea has been a French colony since 1891. French West Africa (AOF) comprises 8 colonies under French administration.'
    }
  },
  {
    year: '1945',
    fr: 'Militant CGT — lutte syndicale en Afrique de l\'Ouest',
    en: 'CGT militant — trade union struggle in West Africa',
    context: {
      fr: 'Après-guerre : vague d\'indépendance en Asie (Inde, Indonésie). Naissance de l\'Union française.',
      en: 'Post-war: wave of independence in Asia (India, Indonesia). Birth of the French Union.'
    }
  },
  {
    year: '1947',
    fr: 'Fondation du Parti Démocratique de Guinée (PDG)',
    en: 'Founding of the Democratic Party of Guinea (PDG)',
    context: {
      fr: 'Le PDG s\'affilie au RDA (Rassemblement Démocratique Africain) créé à Bamako.',
      en: 'The PDG affiliates with the RDA (African Democratic Rally) created in Bamako.'
    }
  },
  {
    year: '1952',
    fr: 'Élu maire de Conakry',
    en: 'Elected Mayor of Conakry',
    context: {
      fr: 'Conakry devient le premier bastion électoral du PDG. Victoire historique sur le parti colonial.',
      en: 'Conakry becomes the first PDG electoral stronghold. Historic victory over the colonial party.'
    }
  },
  {
    year: '1956',
    fr: 'Député à l\'Assemblée nationale française',
    en: 'Deputy to the French National Assembly',
    context: {
      fr: 'Loi Defferre : création des territories d\'outre-mer avec assemblées locales élues.',
      en: 'Defferre Laws: creation of overseas territories with elected local assemblies.'
    }
  },
  {
    year: '1958',
    fr: 'Discours devant de Gaulle (25 août) · Vote Non (28 sept.) · Indépendance (2 oct.)',
    en: 'Speech before de Gaulle (Aug 25) · No vote (Sept 28) · Independence (Oct 2)',
    context: {
      fr: 'De Gaulle propose la Communauté française. Seule la Guinée dit « Non ». Le 2 octobre, Sékou Touré proclame l\'indépendance.',
      en: 'De Gaulle proposes the French Community. Only Guinea says "No". On October 2, Sékou Touré proclaims independence.'
    },
    quote: 'Nous préférons la Pauvreté dans la Liberté à la Richesse dans l\'esclavage.',
    tomeLink: 'tome-1'
  },
  {
    year: '1959',
    fr: 'Tournées officielles : USA, Royaume-Uni, Inde, URSS',
    en: 'Official tours: USA, United Kingdom, India, USSR',
    context: {
      fr: 'La Guinée cherche des partenaires après le retrait français. Visite historique à Washington avec Kennedy.',
      en: 'Guinea seeks partners after the French withdrawal. Historic visit to Washington with Kennedy.'
    }
  },
  {
    year: '1962',
    fr: 'VIe Congrès du PDG — L\'Afrique en Marche',
    en: '6th PDG Congress — L\'Afrique en Marche',
    context: {
      fr: 'Première publication des rapports politiques du PDG. Définition de la doctrine du socialisme africain.',
      en: 'First publication of PDG political reports. Definition of African socialism doctrine.'
    },
    tomeLink: 'tome-10'
  },
  {
    year: '1978–1982',
    fr: 'Réconciliation avec la France — visite de Giscard puis Mitterrand',
    en: 'Reconciliation with France — visits by Giscard and Mitterrand',
    context: {
      fr: 'Après 20 ans de tension, normalisation des relations franco-guinéennes. Mitterrand visite Conakry en 1982.',
      en: 'After 20 years of tension, normalization of Franco-Guinean relations. Mitterrand visits Conakry in 1982.'
    }
  },
  {
    year: '1984',
    fr: 'Décès à Cleveland, États-Unis, le 26 mars',
    en: 'Death in Cleveland, United States, March 26',
    context: {
      fr: 'Hospitalisé aux USA pour un cœur. Décès lors de l\'intervention. Coup d\'État militaire quelques jours plus tard.',
      en: 'Hospitalized in the USA for a heart condition. Death during surgery. Military coup a few days later.'
    }
  }
];
