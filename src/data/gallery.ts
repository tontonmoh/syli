export interface GalleryImage {
  src: string;
  fr: string;
  en: string;
  cr: string;
  year: string;
  category: string;
}

export interface GalleryCategory {
  id: string;
  fr: string;
  en: string;
  images: GalleryImage[];
}

export const galleryData: GalleryCategory[] = [
  {
    id: 'portraits',
    fr: 'Portraits',
    en: 'Portraits',
    images: [
      { src: 'photos/p_souriant_micro.jpg', fr: 'Conférence de presse — sourire et assurance', en: 'Press conference — confidence and ease', cr: '© Getty Images', year: 'c. 1970', category: 'portraits' },
      { src: 'photos/p_portrait_boubou.jpg', fr: 'Portrait officiel en boubou', en: 'Official portrait in boubou', cr: '© Getty Images', year: 'c. 1960', category: 'portraits' },
      { src: 'photos/p_portrait_debout.jpg', fr: 'Portrait debout — Conakry', en: 'Standing portrait — Conakry', cr: '© Getty Images', year: 'c. 1962', category: 'portraits' },
      { src: 'photos/p_portrait_micro.jpg', fr: 'Portrait au micro — regard intense', en: 'Portrait at the microphone — intense gaze', cr: '© Getty Images', year: 'c. 1959', category: 'portraits' },
      { src: 'photos/p_independance58.jpg', fr: 'Proclamation de l\'indépendance — 4 octobre 1958', en: 'Proclamation of independence — October 4, 1958', cr: '© Getty Images', year: '1958', category: 'portraits' },
      { src: 'photos/p_reunion59.jpg', fr: 'Réunion gouvernementale — premières semaines', en: 'Government meeting — first weeks of independence', cr: '© Getty Images', year: 'Février 1959', category: 'portraits' },
      { src: 'photos/img16.jpg', fr: 'Portrait jeune en conversation — années 1950', en: 'Young portrait in conversation — 1950s', cr: '© Getty Images', year: 'c. 1958', category: 'portraits' },
      { src: 'photos/p_portrait_assis.jpg', fr: 'Portrait officiel — début de présidence', en: 'Official portrait — early presidency', cr: '© Getty Images', year: 'c. 1959', category: 'portraits' },
      { src: 'photos/p_us_assis.jpg', fr: 'Visite aux États-Unis', en: 'Visit to the United States', cr: '© Getty Images', year: '1959', category: 'portraits' },
    ]
  },
  {
    id: 'diplomatie',
    fr: 'Diplomatie',
    en: 'Diplomacy',
    images: [
      { src: 'photos/p_kennedy_car.jpg', fr: 'Dans la Lincoln de Kennedy — Washington', en: 'In Kennedy\'s Lincoln — Washington', cr: '© Getty Images', year: '1962', category: 'diplomatie' },
      { src: 'photos/p_reagan.jpg', fr: 'Avec le Président Reagan — Maison Blanche', en: 'With President Reagan — White House', cr: '© Getty Images', year: '1982', category: 'diplomatie' },
      { src: 'photos/p_mitterrand.jpg', fr: 'Avec François Mitterrand — réconciliation franco-guinéenne', en: 'With François Mitterrand — Franco-Guinean reconciliation', cr: '© Getty Images', year: '1982', category: 'diplomatie' },
      { src: 'photos/p_giscard_face.jpg', fr: 'Avec Valéry Giscard d\'Estaing — visite officielle', en: 'With Valéry Giscard d\'Estaing — official visit', cr: '© Getty Images', year: '1978', category: 'diplomatie' },
      { src: 'photos/p_juancarlos_avion.jpg', fr: 'Accueil du Roi Juan Carlos d\'Espagne à Conakry', en: 'Welcoming King Juan Carlos of Spain in Conakry', cr: '© Getty Images', year: '1979', category: 'diplomatie' },
      { src: 'photos/p_juancarlos_diner.jpg', fr: 'Dîner de gala avec le Roi Juan Carlos et la Reine Sofia', en: 'State dinner with King Juan Carlos and Queen Sofia', cr: '© Getty Images', year: '1979', category: 'diplomatie' },
      { src: 'photos/p_hussein.jpg', fr: 'Avec le Roi Hussein de Jordanie — Amman', en: 'With King Hussein of Jordan — Amman', cr: '© Getty Images', year: '1964', category: 'diplomatie' },
      { src: 'photos/p_nehru.jpg', fr: 'Avec Jawaharlal Nehru — Premier ministre de l\'Inde', en: 'With Jawaharlal Nehru — Prime Minister of India', cr: '© Getty Images', year: '1959', category: 'diplomatie' },
      { src: 'photos/p_delegation_paris.jpg', fr: 'Délégation guinéenne — réunion officielle à Paris', en: 'Guinean delegation at official meeting — Paris', cr: '© Getty Images', year: '1958', category: 'diplomatie' },
      { src: 'photos/p_tapis_rouge.jpg', fr: 'Revue des troupes sur tapis rouge — Conakry', en: 'Troop review on red carpet — Conakry', cr: '© Getty Images', year: 'c. 1979', category: 'diplomatie' },
      { src: 'photos/p_londres_garde.jpg', fr: 'Revue de la Garde d\'Honneur — Aéroport de Londres', en: 'Inspecting the Guard of Honour — London Airport', cr: '© Getty Images', year: 'Novembre 1959', category: 'diplomatie' },
      { src: 'photos/p_washington_embassy.jpg', fr: 'À l\'Ambassade de Guinée à Washington', en: 'At the Guinean Embassy in Washington', cr: '© Getty Images', year: 'c. 1959', category: 'diplomatie' },
      { src: 'photos/p_enfant.jpg', fr: 'Serrant la main d\'un enfant — visite aux États-Unis', en: 'Shaking hands with a child — visit to the United States', cr: '© Getty Images', year: '1959', category: 'diplomatie' },
      { src: 'photos/p_diplome1.jpg', fr: 'Réception d\'un diplôme honorifique — North Carolina College', en: 'Receiving honorary degree — North Carolina College', cr: '© Getty Images', year: '1959', category: 'diplomatie' },
      { src: 'photos/p_us_nuit.jpg', fr: 'Arrivée nocturne aux États-Unis', en: 'Night arrival in the United States', cr: '© Getty Images', year: '1959', category: 'diplomatie' },
    ]
  },
  {
    id: 'afrique',
    fr: 'Panafricanisme',
    en: 'Pan-Africanism',
    images: [
      { src: 'photos/p_nasser.jpg', fr: 'Avec Gamal Abdel Nasser — Caire', en: 'With Gamal Abdel Nasser — Cairo', cr: '© Getty Images', year: 'c. 1965', category: 'afrique' },
      { src: 'photos/p_castro_havane.jpg', fr: 'Avec Fidel Castro — Université de La Havane', en: 'With Fidel Castro — University of Havana', cr: '© Getty Images', year: 'c. 1960', category: 'afrique' },
      { src: 'photos/p_castro_conakry.jpg', fr: 'Avec Fidel Castro — revue militaire à Conakry', en: 'With Fidel Castro — military review in Conakry', cr: '© Getty Images', year: 'c. 1972', category: 'afrique' },
      { src: 'photos/p_senghor.jpg', fr: 'Avec Léopold Sédar Senghor — visite au Sénégal', en: 'With Léopold Sédar Senghor — visit to Senegal', cr: '© Getty Images', year: 'Mai 1963', category: 'afrique' },
      { src: 'photos/p_signature.jpg', fr: 'Signature d\'un accord panafricain', en: 'Signing a pan-African agreement', cr: '© Getty Images', year: 'c. 1963', category: 'afrique' },
      { src: 'photos/p_timbres.jpg', fr: 'Timbres « Afrique en Marche » — République de Guinée', en: 'Stamps "Africa on the March" — Republic of Guinea', cr: '© Getty Images', year: 'c. 1965', category: 'afrique' },
      { src: 'photos/p_giscard_portrait.jpg', fr: 'Giscard d\'Estaing devant le portrait de Sékou Touré', en: 'Giscard d\'Estaing before Sékou Touré\'s portrait', cr: '© Getty Images', year: '1978', category: 'afrique' },
    ]
  },
  {
    id: 'guinee',
    fr: 'Guinée',
    en: 'Guinea',
    images: [
      { src: 'photos/p_discours_juancarlos.jpg', fr: 'Discours devant les Rois d\'Espagne — Conakry', en: 'Speech before the Spanish Royals — Conakry', cr: '© Getty Images', year: '1979', category: 'guinee' },
      { src: 'photos/p_pionniers.jpg', fr: 'Brigade nationale des Pionniers de Guinée — Branche Cadets Guevara', en: 'National Brigade of Pioneers of Guinea — Guevara Cadets', cr: '© Getty Images', year: 'c. 1980', category: 'guinee' },
      { src: 'photos/p_horoya.jpg', fr: 'Soldats lisant Horoya — annonce du décès du Président', en: 'Soldiers reading Horoya — announcement of the President\'s death', cr: '© Getty Images', year: 'Mars 1984', category: 'guinee' },
    ]
  },
  {
    id: 'famille',
    fr: 'Famille',
    en: 'Family',
    images: [
      { src: 'photos/p_andree.jpg', fr: 'Hadja Andrée Touré — Première Dame de Guinée', en: 'Hadja Andrée Touré — First Lady of Guinea', cr: '© Getty Images', year: '1959', category: 'famille' },
      { src: 'photos/p_andree_couple.jpg', fr: 'Ahmed Sékou Touré et Andrée Touré en visite officielle', en: 'Ahmed Sékou Touré and Andrée Touré on official visit', cr: '© Getty Images', year: 'c. 1960', category: 'famille' },
      { src: 'photos/p_andree_londres.jpg', fr: 'Sékou Touré avec Andrée — sortie à Londres', en: 'Sékou Touré with Andrée — outing in London', cr: '© Getty Images', year: 'Novembre 1959', category: 'famille' },
      { src: 'photos/p_londres_hotel.jpg', fr: 'Quittant le Claridge\'s Hotel — Londres', en: 'Leaving Claridge\'s Hotel — London', cr: '© Getty Images', year: 'Novembre 1959', category: 'famille' },
      { src: 'photos/img11.jpg', fr: 'Sékou Touré et Andrée Touré lors d\'un gala officiel', en: 'Sékou Touré and Andrée Touré at an official gala', cr: '© Getty Images', year: 'c. 1960', category: 'famille' },
    ]
  }
];
