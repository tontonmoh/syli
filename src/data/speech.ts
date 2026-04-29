export interface SpeechSection {
  id: string;
  speaker: {
    fr: string;
    en: string;
  };
  title: {
    fr: string;
    en: string;
  };
  content: {
    fr: string;
    en: string;
  }[];
  highlight?: {
    fr: string;
    en: string;
  };
}

export const speechData: SpeechSection[] = [
  {
    id: 'saifoulaye',
    speaker: {
      fr: 'Saifoulaye Diallo',
      en: 'Saifoulaye Diallo'
    },
    title: {
      fr: 'I. Discours de bienvenue — Président de l\'Assemblée Territoriale',
      en: 'I. Welcome address — President of the Territorial Assembly'
    },
    highlight: {
      fr: 'Loin d\'être un élément de discorde, nos patriotismes respectifs constituent plutôt le sûr garant d\'un rapprochement et d\'un attachement durables, le facteur encourageant d\'une alliance sincère et réelle, le motif rassurant d\'une Association libre et fraternelle à bases égalitaires.',
      en: 'Far from being an element of discord, our respective patriotisms constitute rather the sure guarantee of a lasting rapprochement and attachment, the encouraging factor of a sincere and real alliance, the reassuring reason for a free and fraternal Association on an equal basis.'
    },
    content: [
      {
        fr: 'Nous vous accueillons avec émotion parce que nous réalisons parfaitement que nous franchissons une étape capitale de notre histoire, un tournant décisif dans nos relations avec la France.',
        en: 'We welcome you with emotion because we fully realize that we are crossing a capital stage in our history, a decisive turning point in our relations with France.'
      },
      {
        fr: 'Nous sommes très à l\'aise dans cette position, persuadés d\'avance d\'être bien compris par notre Hôte, le Général de Gaulle, le fervent patriote, l\'homme des mieux indiqués pour admettre que d\'autres puissent éprouver pour leur Pays les mêmes sentiments qu\'il éprouve lui-même vis-à-vis de la France.',
        en: 'We are very comfortable in this position, persuaded of being well understood by our Host, General de Gaulle, the fervent patriot, the man best placed to understand that others may feel for their Country the same sentiments he himself feels towards France.'
      }
    ]
  },
  {
    id: 'sekou',
    speaker: {
      fr: 'Ahmed Sékou Touré',
      en: 'Ahmed Sékou Touré'
    },
    title: {
      fr: 'II. Allocution de Sékou Touré, Président du Conseil de Gouvernement',
      en: 'II. Address by Sékou Touré, President of the Government Council'
    },
    content: [
      {
        fr: 'L\'épanouissement des valeurs de l\'Afrique est freiné, moins à cause de ceux qui les ont façonnées, qu\'à cause des structures économiques et politiques héritées du régime colonial en déséquilibre avec ses aspirations d\'avenir.',
        en: 'The blossoming of Africa\'s values is impeded less by those who shaped them than by the economic and political structures inherited from the colonial regime — structures out of balance with its aspirations for the future.'
      },
      {
        fr: 'C\'est pourquoi nous voulons corriger, non par des réformes timides et partielles, mais fondamentalement, ces structures afin que le mouvement de nos sociétés suive la ligne ascendante d\'une constante évolution.',
        en: 'That is why we want to correct, not through timid and partial reforms, but fundamentally, these structures so that the movement of our societies follows the ascending line of constant evolution.'
      }
    ]
  },
  {
    id: 'highlight',
    speaker: {
      fr: 'Ahmed Sékou Touré',
      en: 'Ahmed Sékou Touré'
    },
    title: {
      fr: 'Le passage historique',
      en: 'The historic passage'
    },
    highlight: {
      fr: 'Nous avons un premier et indispensable besoin, celui de notre Dignité. Or, il n\'y a pas de Dignité sans Liberté, car tout assujettissement, toute contrainte imposée et subie dégrade celui sur qui elle pèse, lui retire une part de sa qualité d\'Homme. Nous préférons la Pauvreté dans la Liberté à la Richesse dans l\'esclavage.',
      en: 'We have a first and indispensable need: that of our Dignity. Now, there is no Dignity without Freedom, for all subjugation, all imposed and endured constraint, degrades the one on whom it weighs. We prefer Poverty in Freedom to Riches in slavery.'
    },
    content: [
      {
        fr: 'Notre option fondamentale réside dans la décolonisation intégrale de l\'Afrique : ses hommes, son économie, son organisation administrative, en vue de bâtir une Communauté Franco-Africaine solide dont la pérennité sera d\'autant plus garantie qu\'elle n\'aura plus dans son sein des phénomènes d\'injustice ou de discrimination.',
        en: 'Our fundamental option resides in the complete decolonisation of Africa — its people, its economy, its administrative organisation — with a view to building a solid Franco-African Community whose permanence will be guaranteed by the absence of injustice or discrimination.'
      },
      {
        fr: 'La qualité ou plutôt la nouvelle nature des rapports entre la France et ses anciennes colonies devra être déterminée sans paternalisme et sans duperie. En disant NON de manière catégorique à tout aménagement du régime colonial, nous entendons sauver les engagements de la nouvelle Communauté Franco-Africaine.',
        en: 'The new nature of relations between France and its former colonies must be determined without paternalism and without deceit. In saying NO categorically to any arrangement of the colonial regime, we intend to preserve the commitments of the new Franco-African Community.'
      }
    ]
  }
];

export const speechMeta = {
  day: '25',
  month: {
    fr: 'Août 1958',
    en: 'August 1958'
  },
  location: {
    fr: 'Conakry, Palais du Gouvernement',
    en: 'Conakry, Government Palace'
  },
  subtitle: {
    fr: '33 jours avant le vote du Non · 38 jours avant l\'Indépendance',
    en: '33 days before the No vote · 38 days before Independence'
  },
  tag: {
    fr: 'Sékou Touré & Saifoulaye Diallo',
    en: 'Sékou Touré & Saifoulaye Diallo'
  }
};
