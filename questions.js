// Banque de questions (réponses vérifiées sur au moins 2 sources en décembre 2026).
// I(thème, question, [réponses acceptées (la 1re est affichée)], [indices], [mots], manche)
const I = (th, q, a, cl, ws, r) => ({ th, q, a, cl, ws, r });

// Manche 1 : Buzz Éclair  [thème, question, réponses, sujet (facultatif)]
const B1 = [
  ["🌍", "Quelle est la capitale de l’Australie ?", ["Canberra"]],
  ["🎬", "Quel réalisateur a tourné « Pulp Fiction » ?", ["Tarantino"]],
  ["🔬", "Quel est le plus grand océan du monde ?", ["Pacifique"]],
  ["📚", "En quelle année est tombé le mur de Berlin ?", ["1989"]],
  ["🎵", "Quel groupe a chanté « Bohemian Rhapsody » ?", ["Queen"]],
  ["🍷", "Quel est l’ingrédient principal du guacamole ?", ["Avocat", "avocats"]],
  ["⚽", "Quel pays a gagné la Coupe du monde de football en 2018 ?", ["France"]],
  ["🇫🇷", "Quel est le pluriel de « cheval » ?", ["Chevaux"]],
  ["🌍", "Quel est le plus long fleuve entièrement situé en France ?", ["Loire"]],
  ["🔬", "Combien de pattes a une araignée ?", ["8", "huit"]],
  ["🌍", "Quelle est la capitale du Portugal ?", ["Lisbonne"], "capitales"],
  ["🌍", "Quelle est la capitale de la Tchéquie ?", ["Prague"], "capitales"],
  ["🌍", "Quelle est la capitale de la Slovaquie ?", ["Bratislava"], "capitales"],
  ["🌍", "Quelle est la capitale de la Croatie ?", ["Zagreb"], "capitales"],
  ["♟️", "Combien de cases compte un échiquier ?", ["64", "soixante-quatre"], "echecs"],
  ["🏔️", "Quel est le plus haut sommet du monde ?", ["Everest", "Mont Everest"]],
  ["🏜️", "Quel est le plus grand désert chaud du monde ?", ["Sahara", "Le Sahara"]],
  ["🌍", "Quel est le plus petit pays du monde ?", ["Vatican", "Le Vatican", "Cité du Vatican"]],
  ["🔬", "Quelle est la plus grosse planète du système solaire ?", ["Jupiter"], "planetes"],
  ["🔬", "Comment s’appelle le plus petit os du corps humain ?", ["L’étrier", "Étrier", "Stapès"], "oreille"],
  ["🇫🇷", "Combien la France métropolitaine compte-t-elle de régions ?", ["13", "treize"], "regions"],
  ["♈", "Combien y a-t-il de signes du zodiaque ?", ["12", "douze"], "zodiaque"],
  ["🌍", "Quelle est la capitale du Canada ?", ["Ottawa"], "capmonde"],
  ["🌍", "Quelle est la capitale du Brésil ?", ["Brasilia", "Brasília"], "capmonde"],
  ["🌍", "Quelle est la capitale du Japon ?", ["Tokyo"], "capmonde"],
  ["🌍", "Quelle est la capitale de l’Égypte ?", ["Le Caire", "Caire"], "capmonde"],
  ["🌍", "Quelle est la capitale du Maroc ?", ["Rabat"], "capmonde"],
  ["⚗️", "Quel est le numéro atomique de l’or ?", ["79", "soixante-dix-neuf", "soixante dix neuf"]],
  ["🦴", "Combien d’os compte le squelette d’un adulte ?", ["206", "deux cent six"]],
  ["🧬", "Quel est le plus grand organe du corps humain ?", ["La peau", "Peau"]],
  ["🚀", "Quel astronaute a été le premier homme à marcher sur la Lune ?", ["Neil Armstrong", "Armstrong"], "apollo"],
  ["📚", "En quelle année a eu lieu la prise de la Bastille ?", ["1789", "mille sept cent quatre-vingt-neuf", "dix-sept cent quatre-vingt-neuf"], "revolution"],
  ["🎨", "Qui a peint « La Joconde » ?", ["Léonard de Vinci", "Leonard de Vinci", "Vinci", "De Vinci"], "leonard"],
  ["📖", "Quel écrivain a publié « Les Misérables » en 1862 ?", ["Victor Hugo", "Hugo"], "hugo"],
].map((x) => ({ ...I(x[0], x[1], x[2], null, null, 1), top: x[3] }));

// Manche 2 : Devine en 5 indices (du plus dur au plus facile : 5, 4, 3, 2, 1 points)
const B2 = [
  I("🧑 Personnage", "Qui suis-je ?", ["Napoléon", "Napoleon Bonaparte", "Bonaparte"], ["Je suis né en 1769 sur une île de Méditerranée.", "Je suis devenu Premier consul en 1799.", "Je me suis couronné empereur en 1804.", "J’ai perdu à Waterloo.", "On me représente souvent la main glissée dans ma veste."], null, 2),
  I("🧑 Personnage", "Qui suis-je ?", ["Mozart"], ["Je suis né à Salzbourg.", "Enfant prodige, je jouais devant les cours d’Europe.", "J’ai composé « La Flûte enchantée ».", "Je suis mort à Vienne en 1791.", "Mon Requiem est resté inachevé."], null, 2),
  I("🧑 Personnage", "Qui suis-je ?", ["Marie Curie", "Curie", "Madame Curie"], ["Je suis née à Varsovie en 1867.", "Un de mes éléments porte le nom de mon pays natal.", "J’ai été la première femme à enseigner à la Sorbonne.", "J’ai reçu un prix Nobel de physique puis un de chimie.", "J’ai découvert le radium."], null, 2),
  I("📍 Lieu", "Qu’est-ce que je suis ?", ["La tour Eiffel", "Tour Eiffel", "Eiffel"], ["J’ai failli être démontée après 20 ans.", "Je grandis de quelques centimètres en été.", "Gustave m’a construite.", "Je suis à Paris.", "Je suis en fer et je brille la nuit."], null, 2),
  I("📍 Lieu", "Qu’est-ce que je suis ?", ["Mars"], ["Je porte le nom d’un dieu romain.", "Des robots roulent sur moi.", "J’ai deux petites lunes, Phobos et Déimos.", "Je suis la quatrième planète du Soleil.", "On m’appelle la planète rouge."], null, 2),
  I("🐾 Animal", "Qu’est-ce que je suis ?", ["Pieuvre", "Poulpe", "Octopus"], ["Je n’ai aucun os.", "Mes bras goûtent ce qu’ils touchent.", "J’ai trois cœurs.", "Mon sang est bleu.", "J’ai huit bras et je lâche de l’encre."], null, 2),
  I("🎬 Film", "Quel film suis-je ?", ["Titanic"], ["Je dure plus de trois heures.", "J’ai gagné 11 Oscars.", "James Cameron m’a réalisé.", "Leonardo DiCaprio et Kate Winslet jouent dans mon histoire.", "Je raconte le naufrage d’un paquebot en 1912."], null, 2),
  I("🔧 Objet", "Qu’est-ce que je suis ?", ["La montgolfière", "Montgolfière", "Ballon à air chaud"], ["Mes inventeurs étaient papetiers à Annonay.", "Mes premiers passagers furent un mouton, un canard et un coq.", "En 1783, je me suis envolée au-dessus de Paris avec deux hommes à bord.", "Je suis un ballon.", "Je m’élève grâce à de l’air chaud."], null, 2),
  { ...I("🧑 Personnage", "Qui suis-je ?", ["Pilâtre de Rozier", "Pilatre de Rozier", "Rozier"], ["Je suis né en 1756.", "J’enseignais la physique et la chimie à Reims.", "Je suis mort en 1785 en voulant traverser la Manche en ballon.", "Je suis le premier humain à avoir volé, en 1783.", "J’ai piloté la montgolfière avec le marquis d’Arlandes."], null, 2), top: "montgolfiere" },
  { ...I("🧑 Personnage", "Qui sommes-nous ?", ["Les frères Montgolfier", "Montgolfier", "Montgolfiers"], ["Nous étions deux frères.", "Nous fabriquions du papier.", "Nous venions d’Annonay, en Ardèche.", "Un 4 juin 1783, notre ballon s’est envolé devant les notables.", "Notre nom désigne un ballon à air chaud."], null, 2), top: "montgolfiere" },
  { ...I("🧑 Personnage", "Qui suis-je ?", ["Pierre Curie"], ["Je suis professeur à l’École de physique.", "Je me suis marié en 1895.", "J’ai partagé le prix Nobel de physique en 1903 avec ma femme et Becquerel.", "Je suis mort en 1906, renversé par une voiture à cheval.", "Ma femme s’appelle Marie."], null, 2), top: "curie" },
  { ...I("🔧 Objet", "Qu’est-ce que je suis ?", ["L’étrier", "Étrier", "Stapès"], ["Mon nom évoque l’équitation.", "Je suis relié à la fenêtre ovale.", "Je me trouve dans l’oreille moyenne.", "Je fais partie des osselets, avec le marteau et l’enclume.", "Je suis le plus petit os du corps humain."], null, 2), top: "oreille" },
];
B2.push(
  { ...I("🧑 Personnage", "Qui suis-je ?", ["Léonard de Vinci", "Leonard de Vinci", "Vinci", "De Vinci"], ["Je suis né près de Florence en 1452.", "J’ai fini mes jours au Clos-Lucé, près d’Amboise.", "J’ai dessiné l’Homme de Vitruve.", "J’ai peint La Cène.", "J’ai peint La Joconde."], null, 2), top: "leonard" },
  { ...I("🧑 Personnage", "Qui suis-je ?", ["Victor Hugo", "Hugo"], ["Je suis né à Besançon en 1802.", "J’ai vécu en exil à Guernesey.", "J’ai écrit Notre-Dame de Paris.", "J’ai eu des funérailles nationales et je repose au Panthéon.", "J’ai créé Jean Valjean, Cosette et Gavroche."], null, 2), top: "hugo" },
);
const T2 = { "Napoléon": "napoleon", "Mozart": "mozart", "Marie Curie": "curie", "La tour Eiffel": "eiffel", "Mars": "mars", "Pieuvre": "pieuvre", "Titanic": "titanic", "La montgolfière": "montgolfiere" };
B2.forEach((x) => { if (!x.top) x.top = T2[x.a[0]]; });

// Manche 3 : Le Compte à rebours (logique)
const B3 = [
  ["Suite logique : 2, 6, 18, 54, … ?", ["162"]],
  ["Un fermier a 17 moutons. Tous sauf 9 meurent. Combien lui en reste-t-il ?", ["9", "neuf"]],
  ["Suite logique : 1, 1, 2, 3, 5, 8, … ?", ["13", "treize"]],
  ["Plus on m’enlève, plus je grandis. Qui suis-je ?", ["Un trou", "trou"]],
  ["5 machines fabriquent 5 objets en 5 minutes. En combien de minutes 100 machines fabriquent-elles 100 objets ?", ["5", "cinq"]],
  ["Suite logique : 3, 6, 12, 24, … ?", ["48"]],
  ["Suite logique : 1, 4, 9, 16, 25, … ?", ["36"]],
  ["Suite logique : 1, 3, 6, 10, 15, … ?", ["21"]],
  ["Suite logique : 2, 4, 8, 14, 22, … ?", ["32"]],
  ["Qu’est-ce qui monte toujours et ne redescend jamais ?", ["L’âge", "Age", "L’âge"]],
  ["J’ai des villes mais pas de maisons, des forêts mais pas d’arbres, de l’eau mais pas de poissons. Qui suis-je ?", ["Une carte", "Carte", "Carte géographique"]],
  ["Un escargot monte un puits de 10 mètres : 3 mètres le jour, il redescend de 2 mètres la nuit. En combien de jours sort-il du puits ?", ["8", "huit"]],
  ["Suite logique : 2, 5, 11, 23, … ?", ["47", "quarante-sept", "quarante sept"]],
  ["Suite logique : 1, 2, 6, 24, 120, … ?", ["720", "sept cent vingt"]],
  ["Suite logique : 81, 27, 9, 3, … ?", ["1"]],
  ["Suite logique : 1, 8, 27, 64, … ?", ["125", "cent vingt-cinq", "cent vingt cinq"]],
  ["Suite logique : 2, 3, 5, 7, 11, 13, … ?", ["17", "dix-sept", "dix sept"]],
  ["Suite logique : 5, 6, 8, 11, 15, … ?", ["20", "vingt"]],
  ["Quel est le double de la moitié de 37 ?", ["37", "trente-sept", "trente sept"]],
  ["Si 3 chats attrapent 3 souris en 3 minutes, combien de chats faut-il pour attraper 100 souris en 100 minutes ?", ["3", "trois"]],
  ["Un livre coûte 10 € plus la moitié de son prix. Combien coûte-t-il ?", ["20", "vingt"]],
  ["Une bouteille et son bouchon coûtent 1,10 €. La bouteille coûte 1 € de plus que le bouchon. Combien coûte le bouchon ?", ["5 centimes", "cinq centimes", "0,05", "0 05", "5 cents"]],
  ["Combien de mois de l’année ont 28 jours ?", ["12", "douze", "tous", "les douze"]],
  ["Dans une course, vous doublez le deuxième. Quelle est maintenant votre place ?", ["deuxième", "2e", "second", "seconde", "2 eme"]],
  ["Combien font 15 % de 200 ?", ["30", "trente"]],
  ["Quel est le nombre manquant : 3, 9, 27, ?, 243", ["81", "quatre-vingt-un", "quatre vingt un"]],
].map((x) => I("🧠", x[0], x[1], null, null, 3));

// Manche 4 : Le Point Commun (3 mots, il faut trouver le lien)
const B4 = [
  I("🔗", "Quel est le lien ?", ["L’oreille", "Oreille", "Oreille moyenne"], null, ["Marteau", "Enclume", "Étrier"], 4),
  I("🔗", "Quel est le lien ?", ["Les échecs", "Échecs", "Jeu d’échecs", "Échec"], null, ["Fou", "Cavalier", "Tour"], 4),
  I("🔗", "Quel est le lien ?", ["Marie Curie", "Curie", "Madame Curie"], null, ["Polonium", "Radium", "Sorbonne"], 4),
  I("🔗", "Quel est le lien ?", ["La montgolfière", "Montgolfière", "Ballon à air chaud"], null, ["Mouton", "Canard", "Coq"], 4),
  I("🔗", "Quel est le lien ?", ["Mars"], null, ["Phobos", "Déimos", "Planète rouge"], 4),
  I("🔗", "Quel est le lien ?", ["Titanic"], null, ["Jack", "Rose", "Iceberg"], 4),
  I("🔗", "Quel est le lien ?", ["Mozart"], null, ["Salzbourg", "Requiem", "Flûte enchantée"], 4),
  I("🔗", "Quel est le lien ?", ["Napoléon", "Napoleon Bonaparte", "Bonaparte"], null, ["Corse", "Waterloo", "Sainte-Hélène"], 4),
  I("🔗", "Quel est le lien ?", ["La pieuvre", "Pieuvre", "Poulpe", "Octopus"], null, ["Trois cœurs", "Huit bras", "Encre"], 4),
  I("🔗", "Quel est le lien ?", ["La tour Eiffel", "Tour Eiffel", "Eiffel"], null, ["Gustave", "Champ-de-Mars", "Fer puddlé"], 4),
  { ...I("🔗", "Quel est le lien ?", ["Les films aux 11 Oscars", "11 Oscars", "Onze Oscars", "Oscars"], null, ["Ben-Hur", "Titanic", "Le Retour du roi"], 4), top: "titanic" },
  { ...I("🔗", "Quel est le lien ?", ["Le premier vol humain", "Premier vol", "Premier vol habité", "Montgolfière"], null, ["Pilâtre de Rozier", "Marquis d’Arlandes", "Château de la Muette"], 4), top: "montgolfiere" },
  { ...I("🔗", "Quel est le lien ?", ["Capitales européennes", "Capitales d’Europe", "Capitales"], null, ["Lisbonne", "Prague", "Zagreb"], 4), top: "capitales" },
  { ...I("🔗", "Quel est le lien ?", ["Amérique du Sud", "Pays d’Amérique du Sud"], null, ["Brésil", "Chili", "Pérou"], 4), top: "sud" },
];
B4.push(
  { ...I("🔗", "Quel est le lien ?", ["Les Misérables", "Misérables", "Victor Hugo", "Hugo"], null, ["Gavroche", "Cosette", "Jean Valjean"], 4), top: "hugo" },
  { ...I("🔗", "Quel est le lien ?", ["Apollo 11", "Apollo", "La mission Apollo 11", "La Lune"], null, ["Armstrong", "Aldrin", "Collins"], 4), top: "apollo" },
  { ...I("🔗", "Quel est le lien ?", ["La Révolution française", "Révolution française", "Révolution", "1789"], null, ["Tiers état", "Serment du Jeu de paume", "Bastille"], 4), top: "revolution" },
  { ...I("🔗", "Quel est le lien ?", ["Léonard de Vinci", "Leonard de Vinci", "Vinci", "De Vinci"], null, ["La Joconde", "La Cène", "L’Homme de Vitruve"], 4), top: "leonard" },
);
const T4 = { "L’oreille": "oreille", "Les échecs": "echecs", "Marie Curie": "curie", "La montgolfière": "montgolfiere", "Mars": "mars", "Titanic": "titanic", "Mozart": "mozart", "Napoléon": "napoleon", "La pieuvre": "pieuvre", "La tour Eiffel": "eiffel" };
B4.forEach((x) => { if (!x.top) x.top = T4[x.a[0]]; });

// Manche 5 : Les Enchères (liste de réponses acceptées, avec variantes)
const CAP = [["Paris"], ["Londres", "London"], ["Berlin"], ["Madrid"], ["Rome"], ["Lisbonne"], ["Bruxelles"], ["Amsterdam"], ["Luxembourg"], ["Berne"], ["Vienne"], ["Prague"], ["Varsovie"], ["Budapest"], ["Bratislava"], ["Ljubljana"], ["Zagreb"], ["Belgrade"], ["Sarajevo"], ["Podgorica"], ["Skopje"], ["Tirana"], ["Athènes"], ["Sofia"], ["Bucarest"], ["Chisinau", "Kichinev"], ["Kiev", "Kyiv"], ["Minsk"], ["Vilnius"], ["Riga"], ["Tallinn"], ["Helsinki"], ["Stockholm"], ["Oslo"], ["Copenhague"], ["Reykjavik"], ["Dublin"], ["La Valette", "Valette"], ["Nicosie"], ["Moscou"], ["Vaduz"], ["Monaco"], ["Andorre-la-Vieille", "Andorre la Vieille"], ["Saint-Marin", "Saint Marin"], ["Vatican", "Cité du Vatican"], ["Pristina"], ["Ankara"]];
const SUD = [["Argentine"], ["Bolivie"], ["Brésil"], ["Chili"], ["Colombie"], ["Équateur"], ["Guyana"], ["Paraguay"], ["Pérou"], ["Suriname", "Surinam"], ["Uruguay"], ["Venezuela"]];
const PLA = [["Mercure"], ["Vénus"], ["Terre", "La Terre"], ["Mars"], ["Jupiter"], ["Saturne"], ["Uranus"], ["Neptune"]];
const REG = [["Auvergne-Rhône-Alpes", "Auvergne", "Rhône-Alpes"], ["Bourgogne-Franche-Comté", "Bourgogne", "Franche-Comté"], ["Bretagne"], ["Centre-Val de Loire", "Val de Loire"], ["Corse"], ["Grand Est"], ["Hauts-de-France", "Hauts de France"], ["Île-de-France", "Ile de France"], ["Normandie"], ["Nouvelle-Aquitaine", "Aquitaine"], ["Occitanie"], ["Pays de la Loire"], ["Provence-Alpes-Côte d’Azur", "Provence", "PACA"]];
const ZOD = [["Bélier"], ["Taureau"], ["Gémeaux"], ["Cancer"], ["Lion"], ["Vierge"], ["Balance"], ["Scorpion"], ["Sagittaire"], ["Capricorne"], ["Verseau"], ["Poissons", "Poisson"]];
const VOI = [["Belgique"], ["Luxembourg"], ["Allemagne"], ["Suisse"], ["Italie"], ["Monaco"], ["Espagne"], ["Andorre"]];
const IDF = [["Paris"], ["Seine-et-Marne", "Seine et Marne"], ["Yvelines"], ["Essonne"], ["Hauts-de-Seine", "Hauts de Seine"], ["Seine-Saint-Denis", "Seine Saint Denis"], ["Val-de-Marne", "Val de Marne"], ["Val-d’Oise", "Val d Oise"]];
const B5 = [
  { th: "🌍 Capitales", q: "Citez des capitales européennes", start: 8, max: 40, list: CAP, top: "capitales", r: 5 },
  { th: "🌎 Pays", q: "Citez des pays d’Amérique du Sud", start: 4, max: 12, list: SUD, top: "sud", r: 5 },
  { th: "🪐 Planètes", q: "Citez des planètes du système solaire", start: 4, max: 8, list: PLA, top: "planetes", r: 5 },
  { th: "🇫🇷 Régions", q: "Citez des régions de la France métropolitaine", start: 5, max: 13, list: REG, top: "regions", r: 5 },
  { th: "🇫🇷 Voisins", q: "Citez des pays qui ont une frontière terrestre avec la France métropolitaine", start: 4, max: 8, list: VOI, top: "voisins", r: 5 },
  { th: "🗼 Île-de-France", q: "Citez des départements d’Île-de-France", start: 4, max: 8, list: IDF, top: "idf", r: 5 },
  { th: "♈ Zodiaque", q: "Citez des signes du zodiaque", start: 5, max: 12, list: ZOD, top: "zodiaque", r: 5 },
];
// Manche 6 : Photo Zoomée (dessin emoji très zoomé qui se dézoome ; 5 points au début, puis 4, 3, 2, 1)
const Z = [
  ["🍎 Fruit", "🍓", ["Fraise", "Fraises"]],
  ["🍎 Fruit", "🍍", ["Ananas"]],
  ["🍎 Fruit", "🥝", ["Kiwi"]],
  ["🐾 Animal", "🐘", ["Éléphant", "Elephant"]],
  ["🐾 Animal", "🦒", ["Girafe"]],
  ["🐾 Animal", "🦓", ["Zèbre", "Zebre"]],
  ["🐾 Animal", "🐙", ["Pieuvre", "Poulpe"], "pieuvre"],
  ["🐾 Animal", "🐧", ["Manchot", "Pingouin"]],
  ["🐾 Animal", "🦋", ["Papillon"]],
  ["🐾 Animal", "🦉", ["Hibou", "Chouette"]],
  ["🌿 Nature", "🌻", ["Tournesol"]],
  ["🍽️ Aliment", "🥐", ["Croissant"]],
  ["🎵 Instrument", "🎸", ["Guitare"]],
  ["🎵 Instrument", "🎻", ["Violon"]],
  ["🍎 Fruit ou légume", "🍌", ["Banane", "Bananes"]],
  ["🍎 Fruit ou légume", "🍒", ["Cerises", "Cerise"]],
  ["🍎 Fruit ou légume", "🍇", ["Raisin", "Raisins"]],
  ["🍎 Fruit ou légume", "🥕", ["Carotte", "Carottes"]],
  ["🐾 Animal", "🐼", ["Panda"]],
  ["🐾 Animal", "🦁", ["Lion"]],
  ["🐾 Animal", "🐢", ["Tortue"]],
  ["🐾 Animal", "🐸", ["Grenouille"]],
  ["🐾 Animal", "🐞", ["Coccinelle", "Bête à bon Dieu"]],
  ["🐾 Animal", "🐬", ["Dauphin"]],
  ["🎵 Instrument", "🎹", ["Piano"]],
  ["🎵 Instrument", "🥁", ["Batterie"]],
  ["🎵 Instrument", "🎺", ["Trompette"]],
  ["🧰 Objet", "✈️", ["Avion"]],
  ["🧰 Objet", "☂️", ["Parapluie"]],
  ["🧰 Objet", "🔑", ["Clé", "Clef"]],
].map((x) => ({ th: x[0], q: "Qu’est-ce que c’est ?", em: x[1], a: x[2], top: x[3] || "z" + x[1], r: 6 }));
module.exports = { B1, B2, B3, B4, B5, B6: Z };
