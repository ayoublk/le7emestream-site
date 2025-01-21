export interface Recommendation {
  id: number;
  title: string;
  type: string;
  tags: string[];
  image: string;
  addedDate: Date;
  link: string;
}

const recommendations: Recommendation[] = [
  {
    id: 1,
    title: "Raging Grace",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-07-23'),
    link: "placeholder_link"
  },
  {
    id: 2,
    title: "Chungking Express",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-07-16'),
    link: "placeholder_link"
  },
  {
    id: 3,
    title: "Les garçons et Guillaume à table !",
    type: 'Films',
    tags: ['Comédie dramatique'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-06-04'),
    link: "placeholder_link"
  },
  {
    id: 4,
    title: "Furiosa & Mad Max : la recette secrète de leur succès",
    type: 'Vidéos',
    tags: ['Documentaire'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-04-21'),
    link: "placeholder_link"
  },
  {
    id: 5,
    title: "A Wounded Fawn",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-05-14'),
    link: "placeholder_link"
  },
  {
    id: 6,
    title: "DVDFilmsBonus",
    type: 'Vidéos',
    tags: ['Documentaire'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-04-23'),
    link: "placeholder_link"
  },
  {
    id: 7,
    title: "L'heure du loup",
    type: 'Films',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-04-16'),
    link: "placeholder_link"
  },
  {
    id: 8,
    title: "Redline",
    type: 'Films',
    tags: ['Animation'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-04-09'),
    link: "placeholder_link"
  },
  {
    id: 9,
    title: "Attack in the Block",
    type: 'Films',
    tags: ['SF'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-04-02'),
    link: "placeholder_link"
  },
  {
    id: 10,
    title: "Slumdog Millionaire",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-03-26'),
    link: "placeholder_link"
  },
  {
    id: 11,
    title: "Duel",
    type: 'Films',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-03-19'),
    link: "placeholder_link"
  },
  {
    id: 12,
    title: "Shogun",
    type: 'Séries',
    tags: ['Historique'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-03-19'),
    link: "placeholder_link"
  },
  {
    id: 13,
    title: "Jujutsu Kaisen - Saison 2",
    type: 'Animés',
    tags: ['Fantastique'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-03-05'),
    link: "placeholder_link"
  },
  {
    id: 14,
    title: "Good Time",
    type: 'Films',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-02-20'),
    link: "placeholder_link"
  },
  {
    id: 15,
    title: "Soyez sympas, rembobinez",
    type: 'Films',
    tags: ['Comédie'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-02-13'),
    link: "placeholder_link"
  },
  {
    id: 16,
    title: "Arnaques, Crimes et Botanique",
    type: 'Films',
    tags: ['Comédie'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-01-30'),
    link: "placeholder_link"
  },
  {
    id: 17,
    title: "Jawan",
    type: 'Films',
    tags: ['Action'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-01-23'),
    link: "placeholder_link"
  },
  {
    id: 18,
    title: "Happy Together",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2024-01-16'),
    link: "placeholder_link"
  },
  {
    id: 19,
    title: "Paddington",
    type: 'Films',
    tags: ['Comédie dramatique'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-12-19'),
    link: "placeholder_link"
  },
  {
    id: 20,
    title: "I Love You Philip Morris",
    type: 'Films',
    tags: ['Comédie'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-12-12'),
    link: "placeholder_link"
  },
  {
    id: 21,
    title: "Mademoiselle",
    type: 'Films',
    tags: ['Romance'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-12-12'),
    link: "placeholder_link"
  },
  {
    id: 22,
    title: "The Bear",
    type: 'Séries',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-12-12'),
    link: "placeholder_link"
  },
  {
    id: 23,
    title: "The Visit",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-12-05'),
    link: "placeholder_link"
  },
  {
    id: 24,
    title: "Pride",
    type: 'Films',
    tags: ['Comédie dramatique'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-12-05'),
    link: "placeholder_link"
  },
  {
    id: 25,
    title: "Crisis Jung",
    type: 'Séries',
    tags: ['Animation'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-12-05'),
    link: "placeholder_link"
  },
  {
    id: 26,
    title: "Père Nöel : Origines",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-12-05'),
    link: "placeholder_link"
  },
  {
    id: 27,
    title: "Hunt for the Wilderpeople",
    type: 'Films',
    tags: ['Comédie dramatique'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-11-21'),
    link: "placeholder_link"
  },
  {
    id: 28,
    title: "After Life",
    type: 'Séries',
    tags: ['Comédie dramatique'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-11-21'),
    link: "placeholder_link"
  },
  {
    id: 29,
    title: "Inside Jamel Comedy Club",
    type: 'Séries',
    tags: ['Humour'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-11-14'),
    link: "placeholder_link"
  },
  {
    id: 30,
    title: "La nuit où Laurent Gaudreault s'est reveillé",
    type: 'Séries',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-11-14'),
    link: "placeholder_link"
  },
  {
    id: 31,
    title: "Le Théorème de Marguerite",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-11-14'),
    link: "placeholder_link"
  },
  {
    id: 32,
    title: "Master & Commander : De l'autre côté du Monde",
    type: 'Films',
    tags: ['Historique'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-11-14'),
    link: "placeholder_link"
  },
  {
    id: 33,
    title: "It Follows",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-10-31'),
    link: "placeholder_link"
  },
  {
    id: 34,
    title: "Men",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-10-31'),
    link: "placeholder_link"
  },
  {
    id: 35,
    title: "En Place",
    type: 'Séries',
    tags: ['Humour'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-10-24'),
    link: "placeholder_link"
  },
  {
    id: 36,
    title: "La femme de mon frère",
    type: 'Films',
    tags: ['Comédie dramatique'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-10-24'),
    link: "placeholder_link"
  },
  {
    id: 37,
    title: "Andor",
    type: 'Séries',
    tags: ['SF'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-10-24'),
    link: "placeholder_link"
  },
  {
    id: 38,
    title: "Underwater",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-10-17'),
    link: "placeholder_link"
  },
  {
    id: 39,
    title: "Ratatoing",
    type: 'Films',
    tags: ['Animation'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-10-17'),
    link: "placeholder_link"
  },
  {
    id: 40,
    title: "Love, Death & Robots",
    type: 'Séries',
    tags: ['Animation'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-10-17'),
    link: "placeholder_link"
  },
  {
    id: 41,
    title: "Le Bon, la Brute et le Cinglé",
    type: 'Films',
    tags: ['Action'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-10-10'),
    link: "placeholder_link"
  },
  {
    id: 42,
    title: "Deux Soeurs",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-10-10'),
    link: "placeholder_link"
  },
  {
    id: 43,
    title: "Apocalypto",
    type: 'Films',
    tags: ['Action'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-09-19'),
    link: "placeholder_link"
  },
  {
    id: 44,
    title: "I See You",
    type: 'Films',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-09-19'),
    link: "placeholder_link"
  },
  {
    id: 45,
    title: "Sur le chemin de la rédemption",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-09-19'),
    link: "placeholder_link"
  },
  {
    id: 46,
    title: "Erased",
    type: 'Animés',
    tags: ['Animation'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-08-29'),
    link: "placeholder_link"
  },
  {
    id: 47,
    title: "Le Dernier Duel",
    type: 'Films',
    tags: ['Historique'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-08-29'),
    link: "placeholder_link"
  },
  {
    id: 48,
    title: "La Favorite",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-07-04'),
    link: "placeholder_link"
  },
  {
    id: 49,
    title: "500 jours ensemble",
    type: 'Films',
    tags: ['Romance'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-07-04'),
    link: "placeholder_link"
  },
  {
    id: 50,
    title: "La Ligne Rouge",
    type: 'Films',
    tags: ['Guerre'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-07-04'),
    link: "placeholder_link"
  },
  {
    id: 51,
    title: "Les Chatouilles",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-07-04'),
    link: "placeholder_link"
  },
  {
    id: 52,
    title: "Le Daim",
    type: 'Films',
    tags: ['Comédie'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-06-20'),
    link: "placeholder_link"
  },
  {
    id: 53,
    title: "Virgin Suicides",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-06-20'),
    link: "placeholder_link"
  },
  {
    id: 54,
    title: "The Beauty Of",
    type: 'Vidéos',
    tags: ['Culture'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-06-20'),
    link: "placeholder_link"
  },
  {
    id: 55,
    title: "Snow Therapy",
    type: 'Films',
    tags: ['Comédie dramatique'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-06-13'),
    link: "placeholder_link"
  },
  {
    id: 56,
    title: "La Cité de Dieu",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-06-13'),
    link: "placeholder_link"
  },
  {
    id: 57,
    title: "Jusqu'à la garde",
    type: 'Films',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-06-13'),
    link: "placeholder_link"
  },
  {
    id: 58,
    title: "Goodnight Mommy",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-06-13'),
    link: "placeholder_link"
  },
  {
    id: 59,
    title: "Omerta",
    type: 'Séries',
    tags: ['Documentaire'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-06-06'),
    link: "placeholder_link"
  },
  {
    id: 60,
    title: "Bojack Horseman",
    type: 'Séries',
    tags: ['Animation'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-06-06'),
    link: "placeholder_link"
  },
  {
    id: 61,
    title: "La fille du train",
    type: 'Films',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-06-06'),
    link: "placeholder_link"
  },
  {
    id: 62,
    title: "Samuraï Champloo",
    type: 'Animés',
    tags: ['Animation'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-05-30'),
    link: "placeholder_link"
  },
  {
    id: 63,
    title: "Sakamoto Days",
    type: 'Animés',
    tags: ['Action'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-05-30'),
    link: "placeholder_link"
  },
  {
    id: 64,
    title: "Bugsy Malone",
    type: 'Films',
    tags: ['Comédie musicale'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-05-30'),
    link: "placeholder_link"
  },
  {
    id: 65,
    title: "Summertime",
    type: 'Films',
    tags: ['Comédie musicale'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-05-23'),
    link: "placeholder_link"
  },
  {
    id: 66,
    title: "The White Lotus",
    type: 'Séries',
    tags: ['Comédie dramatique'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-05-23'),
    link: "placeholder_link"
  },
  {
    id: 67,
    title: "La fabrique du mensonge : affaire Johnny Depp / Amber Heard",
    type: 'Séries',
    tags: ['Documentaire'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-05-09'),
    link: "placeholder_link"
  },
  {
    id: 68,
    title: "Mr Robot",
    type: 'Séries',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-05-09'),
    link: "placeholder_link"
  },
  {
    id: 69,
    title: "Ludoc",
    type: 'Vidéos',
    tags: ['Documentaire'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-05-09'),
    link: "placeholder_link"
  },
  {
    id: 70,
    title: "L'exorcisme d'Emily Rose",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-05-09'),
    link: "placeholder_link"
  },
  {
    id: 71,
    title: "The Eric Andre Show",
    type: 'Séries',
    tags: ['Humour'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-05-02'),
    link: "placeholder_link"
  },
  {
    id: 72,
    title: "La légende de Beowulf",
    type: 'Films',
    tags: ['Animation'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-05-02'),
    link: "placeholder_link"
  },
  {
    id: 73,
    title: "Mad God",
    type: 'Films',
    tags: ['Animation'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-05-02'),
    link: "placeholder_link"
  },
  {
    id: 74,
    title: "Worldskills la série",
    type: 'Séries',
    tags: ['Culture'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-05-02'),
    link: "placeholder_link"
  },
  {
    id: 75,
    title: "Acharnés",
    type: 'Séries',
    tags: ['Comédie dramatique'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-04-25'),
    link: "placeholder_link"
  },
  {
    id: 76,
    title: "NARVALO",
    type: 'Séries',
    tags: ['Humour'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-04-25'),
    link: "placeholder_link"
  },
  {
    id: 77,
    title: "Brimstone",
    type: 'Films',
    tags: ['Western'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-04-25'),
    link: "placeholder_link"
  },
  {
    id: 78,
    title: "Ne dis rien",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-04-25'),
    link: "placeholder_link"
  },
  {
    id: 79,
    title: "The Simpson Park",
    type: 'Sites',
    tags: ['Site'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-04-18'),
    link: "placeholder_link"
  },
  {
    id: 80,
    title: "Réalisé sans trucages",
    type: 'Podcasts',
    tags: ['Culture'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-04-18'),
    link: "placeholder_link"
  },
  {
    id: 81,
    title: "Les frères Pétoux",
    type: 'Séries',
    tags: ['Humour'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-04-11'),
    link: "placeholder_link"
  },
  {
    id: 82,
    title: "Valhalla Rising : le guerrier silencieux",
    type: 'Films',
    tags: ['Action'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-04-11'),
    link: "placeholder_link"
  },
  {
    id: 83,
    title: "Invisible Man",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-04-11'),
    link: "placeholder_link"
  },
  {
    id: 84,
    title: "The Chainsaw Man",
    type: 'Animés',
    tags: ['Action'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-04-11'),
    link: "placeholder_link"
  },
  {
    id: 85,
    title: "The Raid",
    type: 'Films',
    tags: ['Action'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-04-04'),
    link: "placeholder_link"
  },
  {
    id: 86,
    title: "Athena : le making-of",
    type: 'Vidéos',
    tags: ['Culture'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-04-04'),
    link: "placeholder_link"
  },
  {
    id: 87,
    title: "Rushmore",
    type: 'Films',
    tags: ['Humour'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-04-04'),
    link: "placeholder_link"
  },
  {
    id: 88,
    title: "Arcane",
    type: 'Animés',
    tags: ['Action'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-03-14'),
    link: "placeholder_link"
  },
  {
    id: 89,
    title: "The Host",
    type: 'Films',
    tags: ['Action'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-03-07'),
    link: "placeholder_link"
  },
  {
    id: 90,
    title: "Invasion Los Angeles",
    type: 'Films',
    tags: ['SF'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-03-07'),
    link: "placeholder_link"
  },
  {
    id: 91,
    title: "Strappare Lungo I Bordi",
    type: 'Séries',
    tags: ['Comédie dramatique'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-03-07'),
    link: "placeholder_link"
  },
  {
    id: 92,
    title: "Saint Maud",
    type: 'Films',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-02-21'),
    link: "placeholder_link"
  },
  {
    id: 93,
    title: "Gangs of London",
    type: 'Séries',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-02-21'),
    link: "placeholder_link"
  },
  {
    id: 94,
    title: "Le journal de Bridget Jones",
    type: 'Films',
    tags: ['Humour'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-02-14'),
    link: "placeholder_link"
  },
  {
    id: 95,
    title: "Les enfants du paradis",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-02-14'),
    link: "placeholder_link"
  },
  {
    id: 96,
    title: "Bo Burnham : Inside",
    type: 'Films',
    tags: ['Humour'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-01-31'),
    link: "placeholder_link"
  },
  {
    id: 97,
    title: "Vinland Saga",
    type: 'Animés',
    tags: ['Action'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-01-31'),
    link: "placeholder_link"
  },
  {
    id: 98,
    title: "Tucker et Dale fightent le mal",
    type: 'Films',
    tags: ['Humour'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-01-31'),
    link: "placeholder_link"
  },
  {
    id: 99,
    title: "La Nuée",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-01-24'),
    link: "placeholder_link"
  },
  {
    id: 100,
    title: "Au nom de la Rose",
    type: 'Films',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-01-24'),
    link: "placeholder_link"
  },
  {
    id: 101,
    title: "Onoda",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-01-24'),
    link: "placeholder_link"
  },
  {
    id: 102,
    title: "OZ",
    type: 'Séries',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-01-17'),
    link: "placeholder_link"
  },
  {
    id: 103,
    title: "Palm Springs",
    type: 'Films',
    tags: ['Humour'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-01-17'),
    link: "placeholder_link"
  },
  {
    id: 104,
    title: "Animal Kingdom",
    type: 'Séries',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-01-17'),
    link: "placeholder_link"
  },
  {
    id: 105,
    title: "Karim Debbache",
    type: 'Vidéos',
    tags: ['Culture'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-01-10'),
    link: "placeholder_link"
  },
  {
    id: 106,
    title: "Hell hole",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-01-10'),
    link: "placeholder_link"
  },
  {
    id: 107,
    title: "Come and see",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2023-01-10'),
    link: "placeholder_link"
  },
  {
    id: 108,
    title: "Junk Head",
    type: 'Films',
    tags: ['SF'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-27'),
    link: "placeholder_link"
  },
  {
    id: 109,
    title: "Starship Troopers",
    type: 'Films',
    tags: ['Action'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-27'),
    link: "placeholder_link"
  },
  {
    id: 110,
    title: "The strangers",
    type: 'Films',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-20'),
    link: "placeholder_link"
  },
  {
    id: 111,
    title: "Colour Out of Space",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-20'),
    link: "placeholder_link"
  },
  {
    id: 112,
    title: "Gangs of New York",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-20'),
    link: "placeholder_link"
  },
  {
    id: 113,
    title: "L'assassinat de Jesse James par le lâche Robert Ford",
    type: 'Films',
    tags: ['Western'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-13'),
    link: "placeholder_link"
  },
  {
    id: 114,
    title: "Pig",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-13'),
    link: "placeholder_link"
  },
  {
    id: 115,
    title: "Lastman",
    type: 'Séries',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-13'),
    link: "placeholder_link"
  },
  {
    id: 116,
    title: "Lilyhammer",
    type: 'Séries',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-06'),
    link: "placeholder_link"
  },
  {
    id: 117,
    title: "Freaks Out",
    type: 'Films',
    tags: ['Action'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-06'),
    link: "placeholder_link"
  },
  {
    id: 118,
    title: "Thelma",
    type: 'Films',
    tags: ['Horreur'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-06'),
    link: "placeholder_link"
  },
  {
    id: 119,
    title: "Ping Pong the Animation",
    type: 'Animés',
    tags: ['Sport'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-06'),
    link: "placeholder_link"
  },
  {
    id: 120,
    title: "The Great Review",
    type: 'Vidéos',
    tags: ['Culture'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-06'),
    link: "placeholder_link"
  },
  {
    id: 121,
    title: "After Yang",
    type: 'Films',
    tags: ['SF'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-06'),
    link: "placeholder_link"
  },
  {
    id: 122,
    title: "\"Chroma\" par Karim Debbache",
    type: 'Vidéos',
    tags: ['Culture'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-06'),
    link: "placeholder_link"
  },
  {
    id: 123,
    title: "Le Diner de Cons",
    type: 'Films',
    tags: ['Humour'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-06'),
    link: "placeholder_link"
  },
  {
    id: 124,
    title: "Chronik Fiction",
    type: 'Vidéos',
    tags: ['Culture'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-12-06'),
    link: "placeholder_link"
  },
  {
    id: 125,
    title: "EO",
    type: 'Films',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-11-29'),
    link: "placeholder_link"
  },
  {
    id: 126,
    title: "The night of",
    type: 'Séries',
    tags: ['Drame'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-11-29'),
    link: "placeholder_link"
  },
  {
    id: 127,
    title: "Blue Lock",
    type: 'Animés',
    tags: ['Sport'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-11-29'),
    link: "placeholder_link"
  },
  {
    id: 128,
    title: "Clone Wars (2003-2005)",
    type: 'Séries',
    tags: ['Action'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-11-29'),
    link: "placeholder_link"
  },
  {
    id: 129,
    title: "Swiss Army Man",
    type: 'Films',
    tags: ['Comédie dramatique'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-03-14'),
    link: "placeholder_link"
  },
  {
    id: 130,
    title: "The Nightingale",
    type: 'Films',
    tags: ['Thriller'],
    image: "placeholder_image_url",
    addedDate: new Date('2022-03-14'),
    link: "placeholder_link"
  }
];

export default recommendations;