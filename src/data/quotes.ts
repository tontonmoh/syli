export interface Quote {
  id: string;
  fr: string;
  en: string;
  source: string;
  theme: string;
  themeFr: string;
  themeEn: string;
}

export const quotesData: Quote[] = [
  {
    id: 'q1',
    fr: 'Nous préférons la Pauvreté dans la Liberté à la Richesse dans l\'esclavage.',
    en: 'We prefer poverty in freedom to riches in slavery.',
    source: 'Discours du 25 août 1958',
    theme: 'liberte',
    themeFr: 'Liberté',
    themeEn: 'Freedom'
  },
  {
    id: 'q2',
    fr: 'Il n\'y a pas de Dignité sans Liberté, car tout assujettissement, toute contrainte imposée et subie dégrade celui sur qui elle pèse.',
    en: 'There is no Dignity without Freedom, for all subjugation, all imposed and endured constraint, degrades the one on whom it weighs.',
    source: 'Discours du 25 août 1958',
    theme: 'dignite',
    themeFr: 'Dignité',
    themeEn: 'Dignity'
  },
  {
    id: 'q3',
    fr: 'La Liberté, c\'est le privilège de tout homme, le droit naturel de toute société ou de tout peuple.',
    en: 'Freedom is the privilege of every man, the natural right of every society or every people.',
    source: 'Discours du 25 août 1958',
    theme: 'liberte',
    themeFr: 'Liberté',
    themeEn: 'Freedom'
  },
  {
    id: 'q4',
    fr: 'La Guinée n\'est pas seulement cette entité géographique que les hasards de l\'Histoire ont délimitée, c\'est aussi une part vive de l\'Afrique, un morceau de ce continent qui palpite, sent, agit et pense.',
    en: 'Guinea is not only the geographic entity that History has delimited; it is also a living part of Africa, a piece of this continent that throbs, feels, acts and thinks.',
    source: 'Discours du 25 août 1958',
    theme: 'afrique',
    themeFr: 'Afrique',
    themeEn: 'Africa'
  },
  {
    id: 'q5',
    fr: 'L\'unité de l\'Afrique, c\'est le pouvoir de 250 millions d\'hommes animés d\'une même volonté et allant d\'un même pas vers des objectifs communs.',
    en: 'The unity of Africa is the power of 250 million people driven by a common will and moving together towards common goals.',
    source: 'L\'Afrique en Marche, Tome X',
    theme: 'afrique',
    themeFr: 'Afrique',
    themeEn: 'Africa'
  },
  {
    id: 'q6',
    fr: 'La culture est le bien suprême de l\'humanité et elle est le bien commun à tous les hommes.',
    en: 'Culture is the supreme good of humanity and it is the common good of all people.',
    source: 'L\'Afrique en Marche, Tome X',
    theme: 'culture',
    themeFr: 'Culture',
    themeEn: 'Culture'
  },
  {
    id: 'q7',
    fr: 'L\'ambition suprême de notre peuple et de notre Parti est de demeurer constamment un peuple et un Parti conscients, utiles et dignes, résolument engagés dans le combat d\'édification du bien-être populaire.',
    en: 'The supreme ambition of our people and our Party is to remain constantly a people and a Party that is conscious, useful and dignified, resolutely engaged in the struggle to build popular well-being.',
    source: 'L\'Afrique en Marche, Tome X',
    theme: 'peuple',
    themeFr: 'Peuple',
    themeEn: 'People'
  },
  {
    id: 'q8',
    fr: 'La Révolution ne s\'importe ni ne se donne en cadeau. Elle est une réalité vivante qui se traduit dans la pensée, la conscience et l\'action résolue de tous ceux qui la font.',
    en: 'Revolution is neither imported nor given as a gift. It is a living reality that manifests itself in the thought, consciousness and resolute action of all those who make it.',
    source: 'L\'Afrique en Marche, Tome X',
    theme: 'liberte',
    themeFr: 'Liberté',
    themeEn: 'Freedom'
  },
  {
    id: 'q9',
    fr: 'L\'art est un moyen pour l\'homme, un moyen pour la société, donc un moyen pour notre peuple et notre Révolution.',
    en: 'Art is a means for humanity, a means for society, therefore a means for our people and our Revolution.',
    source: 'L\'Afrique en Marche, Tome X',
    theme: 'culture',
    themeFr: 'Culture',
    themeEn: 'Culture'
  },
  {
    id: 'q10',
    fr: 'Dire la vérité, c\'est vouloir la réussite ; dénoncer les insuffisances, combattre les défauts, c\'est accroître les chances de succès de notre Révolution.',
    en: 'Speaking the truth is wanting success; denouncing shortcomings, fighting faults, is increasing the chances of success of our Revolution.',
    source: 'L\'Afrique en Marche, Tome X',
    theme: 'peuple',
    themeFr: 'Peuple',
    themeEn: 'People'
  },
  {
    id: 'q11',
    fr: 'Nous percevons le caractère irrésistible et irréversible du mouvement d\'émancipation des peuples animés d\'une conscience révolutionnaire et armés d\'une volonté de progrès.',
    en: 'We perceive the irresistible and irreversible character of the emancipation movement of peoples animated by a revolutionary consciousness and armed with a will for progress.',
    source: 'L\'Afrique en Marche, Tome X',
    theme: 'afrique',
    themeFr: 'Afrique',
    themeEn: 'Africa'
  },
  {
    id: 'q12',
    fr: 'Loin d\'être un élément de discorde, nos patriotismes respectifs constituent plutôt le sûr garant d\'un rapprochement et d\'un attachement durables.',
    en: 'Far from being an element of discord, our respective patriotisms constitute rather the sure guarantee of a lasting rapprochement and attachment.',
    source: 'Saifoulaye Diallo, 25 août 1958',
    theme: 'dignite',
    themeFr: 'Dignité',
    themeEn: 'Dignity'
  }
];

export const quoteThemes = [
  { id: 'all', fr: 'Toutes', en: 'All' },
  { id: 'liberte', fr: 'Liberté', en: 'Freedom' },
  { id: 'dignite', fr: 'Dignité', en: 'Dignity' },
  { id: 'afrique', fr: 'Afrique', en: 'Africa' },
  { id: 'peuple', fr: 'Peuple', en: 'People' },
  { id: 'culture', fr: 'Culture', en: 'Culture' }
];
