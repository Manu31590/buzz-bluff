// Banque de questions (réponses vérifiées sur 2 sources en décembre 2026). Ajoute les tiennes en suivant le même format.
// I(thème, question, [réponses acceptées (la 1re est affichée)], [indices], manche)
const I = (th, q, a, cl, r) => ({ th, q, a, cl, r });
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
].map((x) => I(x[0], x[1], x[2], null, 1));
const B2 = [
  I("📚", "Qui suis-je ?", ["Napoléon", "Napoleon Bonaparte"], ["Je suis né en 1769 sur une île de Méditerranée.", "Je suis devenu Premier consul en 1799.", "Je me suis couronné empereur en 1804.", "J’ai perdu à Waterloo.", "On me représente souvent la main glissée dans ma veste."], 2),
  I("🌍", "Qu’est-ce que je suis ?", ["La tour Eiffel", "Eiffel"], ["J’ai été construite pour une exposition universelle.", "Je mesure 330 mètres, antennes comprises.", "Je suis en fer.", "J’ai été inaugurée en 1889.", "Je me dresse à Paris, sur le Champ-de-Mars."], 2),
  I("🎵", "Qui suis-je ?", ["Mozart"], ["Je suis né à Salzbourg.", "Enfant prodige, je jouais devant les cours d’Europe.", "J’ai composé « La Flûte enchantée ».", "Je suis mort à Vienne en 1791.", "Mon Requiem est resté inachevé."], 2),
  I("🔬", "Qu’est-ce que je suis ?", ["Mars"], ["Je porte le nom d’un dieu romain.", "Des robots roulent sur moi.", "J’ai deux petites lunes, Phobos et Déimos.", "Je suis la quatrième planète du Soleil.", "On m’appelle la planète rouge."], 2),
];
const B3 = [
  ["Suite logique : 2, 6, 18, 54, … ?", ["162"]],
  ["Un fermier a 17 moutons. Tous sauf 9 meurent. Combien lui en reste-t-il ?", ["9", "neuf"]],
  ["Suite logique : 1, 1, 2, 3, 5, 8, … ?", ["13", "treize"]],
  ["Plus on m’enlève, plus je grandis. Qui suis-je ?", ["Un trou", "trou"]],
  ["5 machines fabriquent 5 objets en 5 minutes. En combien de minutes 100 machines fabriquent-elles 100 objets ?", ["5", "cinq"]],
].map((x) => I("🧠", x[0], x[1], null, 3));
module.exports = { B1, B2, B3 };
