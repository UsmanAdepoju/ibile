import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({ url: "file:dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");

  // ── WORDS ────────────────────────────────────────────────────────────────
  const words = [
    // Body
    { yoruba: " ori", english: "head", category: "body", difficulty: "easy", isWordleWord: true },
    { yoruba: "oju", english: "eye / face", category: "body", difficulty: "easy", isWordleWord: true },
    { yoruba: "enu", english: "mouth", category: "body", difficulty: "easy", isWordleWord: true },
    { yoruba: "owo", english: "hand / money", category: "body", difficulty: "easy", isWordleWord: true },
    { yoruba: "ese", english: "leg / foot", category: "body", difficulty: "easy", isWordleWord: true },
    { yoruba: "ara", english: "body", category: "body", difficulty: "easy", isWordleWord: true },
    { yoruba: "eti", english: "ear", category: "body", difficulty: "easy", isWordleWord: true },
    { yoruba: "eyin", english: "back / teeth", category: "body", difficulty: "easy", isWordleWord: true },
    // Nature
    { yoruba: "omi", english: "water", category: "nature", difficulty: "easy", isWordleWord: true },
    { yoruba: "ina", english: "fire", category: "nature", difficulty: "easy", isWordleWord: true },
    { yoruba: "afefe", english: "wind / breeze", category: "nature", difficulty: "medium", isWordleWord: true },
    { yoruba: "orun", english: "sun / sky / heaven", category: "nature", difficulty: "easy", isWordleWord: true },
    { yoruba: "osupa", english: "moon", category: "nature", difficulty: "medium", isWordleWord: true },
    { yoruba: "ojo", english: "rain / day", category: "nature", difficulty: "easy", isWordleWord: true },
    { yoruba: "igbo", english: "forest", category: "nature", difficulty: "easy", isWordleWord: true },
    { yoruba: "odo", english: "river", category: "nature", difficulty: "easy", isWordleWord: true },
    // Family
    { yoruba: "baba", english: "father", category: "family", difficulty: "easy", isWordleWord: true },
    { yoruba: "iya", english: "mother", category: "family", difficulty: "easy", isWordleWord: true },
    { yoruba: "omo", english: "child", category: "family", difficulty: "easy", isWordleWord: true },
    { yoruba: "egbon", english: "elder sibling", category: "family", difficulty: "easy", isWordleWord: true },
    { yoruba: "aburo", english: "younger sibling", category: "family", difficulty: "easy", isWordleWord: true },
    { yoruba: "iyawo", english: "wife / bride", category: "family", difficulty: "medium", isWordleWord: true },
    { yoruba: "oko", english: "husband / farm", category: "family", difficulty: "easy", isWordleWord: true },
    // Food
    { yoruba: "eba", english: "cassava dumpling", category: "food", difficulty: "easy", isWordleWord: true },
    { yoruba: "efo", english: "vegetable", category: "food", difficulty: "easy", isWordleWord: true },
    { yoruba: "obe", english: "soup / stew", category: "food", difficulty: "easy", isWordleWord: true },
    { yoruba: "eja", english: "fish", category: "food", difficulty: "easy", isWordleWord: true },
    { yoruba: "eran", english: "meat", category: "food", difficulty: "easy", isWordleWord: true },
    { yoruba: "agbon", english: "coconut", category: "food", difficulty: "medium", isWordleWord: true },
    { yoruba: "ogede", english: "banana / plantain", category: "food", difficulty: "medium", isWordleWord: true },
    { yoruba: "iyan", english: "pounded yam", category: "food", difficulty: "easy", isWordleWord: true },
    { yoruba: "isu", english: "yam", category: "food", difficulty: "easy", isWordleWord: true },
    { yoruba: "oka", english: "corn / maize", category: "food", difficulty: "easy", isWordleWord: true },
    // Actions/Verbs
    { yoruba: "je", english: "eat", category: "verb", difficulty: "easy", isWordleWord: false },
    { yoruba: "mu", english: "drink / take", category: "verb", difficulty: "easy", isWordleWord: false },
    { yoruba: "lo", english: "go", category: "verb", difficulty: "easy", isWordleWord: false },
    { yoruba: "wa", english: "come", category: "verb", difficulty: "easy", isWordleWord: false },
    { yoruba: "sun", english: "sleep", category: "verb", difficulty: "easy", isWordleWord: false },
    { yoruba: "rin", english: "walk", category: "verb", difficulty: "easy", isWordleWord: false },
    { yoruba: "sare", english: "run", category: "verb", difficulty: "easy", isWordleWord: true },
    { yoruba: "ka", english: "read / count", category: "verb", difficulty: "easy", isWordleWord: false },
    { yoruba: "ko", english: "write / learn", category: "verb", difficulty: "easy", isWordleWord: false },
    // Colours
    { yoruba: "pupa", english: "red", category: "colour", difficulty: "easy", isWordleWord: true },
    { yoruba: "funfun", english: "white", category: "colour", difficulty: "easy", isWordleWord: false },
    { yoruba: "dudu", english: "black", category: "colour", difficulty: "easy", isWordleWord: false },
    { yoruba: "alawọ", english: "green", category: "colour", difficulty: "medium", isWordleWord: false },
    // Animals
    { yoruba: "aja", english: "dog", category: "animal", difficulty: "easy", isWordleWord: true },
    { yoruba: "ologbo", english: "cat", category: "animal", difficulty: "medium", isWordleWord: false },
    { yoruba: "esin", english: "horse", category: "animal", difficulty: "easy", isWordleWord: true },
    { yoruba: "agutan", english: "sheep", category: "animal", difficulty: "medium", isWordleWord: false },
    { yoruba: "ewure", english: "goat", category: "animal", difficulty: "medium", isWordleWord: false },
    { yoruba: "adiye", english: "chicken", category: "animal", difficulty: "medium", isWordleWord: false },
    { yoruba: "erin", english: "elephant", category: "animal", difficulty: "easy", isWordleWord: true },
    { yoruba: "kiniun", english: "lion", category: "animal", difficulty: "medium", isWordleWord: false },
    { yoruba: "obo", english: "monkey", category: "animal", difficulty: "easy", isWordleWord: true },
    // Greetings
    { yoruba: "eku aro", english: "good morning", category: "greeting", difficulty: "easy", isWordleWord: false },
    { yoruba: "eku ale", english: "good evening", category: "greeting", difficulty: "easy", isWordleWord: false },
    // Culture / values
    { yoruba: "ola", english: "honour / prestige", category: "culture", difficulty: "easy", isWordleWord: true },
    { yoruba: "iwa", english: "character / behaviour", category: "culture", difficulty: "easy", isWordleWord: true },
    { yoruba: "ife", english: "love", category: "culture", difficulty: "easy", isWordleWord: true },
    { yoruba: "ayo", english: "joy", category: "culture", difficulty: "easy", isWordleWord: true },
    { yoruba: "ori", english: "personal destiny", category: "culture", difficulty: "easy", isWordleWord: true },
    { yoruba: "egungun", english: "masquerade / ancestor", category: "culture", difficulty: "hard", isWordleWord: false },
    { yoruba: "orisa", english: "deity / divinity", category: "culture", difficulty: "medium", isWordleWord: false },
    { yoruba: "ogbon", english: "wisdom", category: "culture", difficulty: "medium", isWordleWord: true },
    { yoruba: "irele", english: "humility", category: "culture", difficulty: "medium", isWordleWord: false },
    { yoruba: "aanu", english: "mercy / compassion", category: "culture", difficulty: "medium", isWordleWord: true },
  ];

  for (const word of words) {
    await prisma.word.upsert({
      where: { yoruba: word.yoruba },
      update: word,
      create: word,
    });
  }
  console.log(`✓ Seeded ${words.length} words`);

  // ── PROVERBS ─────────────────────────────────────────────────────────────
  const proverbs = [
    {
      yoruba: "Iwa l'ewa",
      english: "Character is beauty",
      explanation: "True beauty lies in one's character and moral conduct, not physical appearance.",
      category: "character",
      dayIndex: 1,
    },
    {
      yoruba: "Bi a ba ti n wo aso eni, la n se oro eni",
      english: "The way you dress is the way you will be addressed",
      explanation: "Presentation and first impressions matter in how people treat you.",
      category: "wisdom",
      dayIndex: 2,
    },
    {
      yoruba: "Agba kii wa loja ki ori omo tuntun wo",
      english: "An elder does not stand in the market while the head of a newborn is twisted",
      explanation: "Elders have a responsibility to protect and guide the young.",
      category: "community",
      dayIndex: 3,
    },
    {
      yoruba: "Enia l'aso mi",
      english: "People are my garment / my wealth",
      explanation: "Human relationships and community are the greatest treasure.",
      category: "community",
      dayIndex: 4,
    },
    {
      yoruba: "Bi owo ba pọ, a a fi ọwọ meji mu obe",
      english: "When money is plenty, we use both hands to hold the spoon",
      explanation: "Abundance allows generosity and ease.",
      category: "wealth",
      dayIndex: 5,
    },
    {
      yoruba: "Ori ni gbe ni, oran ode orun",
      english: "It is one's destiny (ori) that carries one, not the affairs of heaven alone",
      explanation: "Personal effort and destiny work together for success.",
      category: "destiny",
      dayIndex: 6,
    },
    {
      yoruba: "Omo ti a ko, ko ni ipa ile baba re",
      english: "A child that is not trained will not know the heritage of his father's house",
      explanation: "Education and training are essential for cultural continuity.",
      category: "education",
      dayIndex: 7,
    },
    {
      yoruba: "Adie meje ko je igba esin",
      english: "Seven chickens cannot eat two hundred yams",
      explanation: "Resources should be proportional to need; do not be greedy.",
      category: "moderation",
      dayIndex: 8,
    },
    {
      yoruba: "Ile ni ile, orun si ni orun",
      english: "Home is home and heaven is heaven",
      explanation: "There is no place like home; home has its unique comfort.",
      category: "home",
      dayIndex: 9,
    },
    {
      yoruba: "Ti a ba n pa ejo, a ko gbodo je apakan",
      english: "When killing a snake, do not spare any part",
      explanation: "When dealing with a problem, deal with it completely.",
      category: "resolve",
      dayIndex: 10,
    },
    {
      yoruba: "Omo enikan ko to ile afe",
      english: "One person's child cannot fill the entertainment house",
      explanation: "It takes a community; collective effort achieves more.",
      category: "community",
      dayIndex: 11,
    },
    {
      yoruba: "Ohun ti ojo aiye ba fun ni, ojo iku yoo gba pada",
      english: "What the day of birth gives, the day of death will take back",
      explanation: "Everything in life is temporary; be grateful and humble.",
      category: "life",
      dayIndex: 12,
    },
    {
      yoruba: "Opolopo owo ko ni ola, iwa pele l'ola",
      english: "Much money is not prestige; gentle character is prestige",
      explanation: "Wealth does not equal honour; respectful behaviour does.",
      category: "character",
      dayIndex: 13,
    },
    {
      yoruba: "Bi a ba n se ni, la n jiya",
      english: "What we do is what we suffer",
      explanation: "Actions have consequences; reap what you sow.",
      category: "karma",
      dayIndex: 14,
    },
    {
      yoruba: "Egan ko ye omo alade",
      english: "Arrogance does not suit a prince",
      explanation: "Those born into privilege should remain humble.",
      category: "humility",
      dayIndex: 15,
    },
    {
      yoruba: "Eni to ba nton omi lori okuta, agbara omi lo n mu",
      english: "Whoever pours water on a stone uses the strength of water",
      explanation: "Persistence and patience can overcome the hardest obstacles.",
      category: "perseverance",
      dayIndex: 16,
    },
    {
      yoruba: "Ewe omo kii duro lori ago",
      english: "Fresh leaves do not stay long on a cup",
      explanation: "Youth and energy are fleeting; cherish them.",
      category: "time",
      dayIndex: 17,
    },
    {
      yoruba: "Ogbon ju agbara lo",
      english: "Wisdom surpasses strength",
      explanation: "Intelligence and cunning outlast brute force.",
      category: "wisdom",
      dayIndex: 18,
    },
    {
      yoruba: "Enikeni ti ko ba mọ ilu rẹ, kii mọ ọ̀nà rẹ",
      english: "Whoever does not know their town does not know its path",
      explanation: "Know your roots; understanding your origin guides your direction.",
      category: "identity",
      dayIndex: 19,
    },
    {
      yoruba: "Ajo l'ajo, ile ni ile",
      english: "Travel is travel, but home is home",
      explanation: "No matter how far you go, your roots and home remain primary.",
      category: "home",
      dayIndex: 20,
    },
  ];

  for (let i = 0; i < proverbs.length; i++) {
    await prisma.proverb.upsert({
      where: { id: i + 1 },
      update: proverbs[i],
      create: proverbs[i],
    });
  }
  console.log(`✓ Seeded ${proverbs.length} proverbs`);

  // ── WARRIORS ─────────────────────────────────────────────────────────────
  const warriors = [
    {
      name: "Kurumi",
      yorubaName: "Kurumi",
      period: "19th century (c. 1790–1861)",
      origin: "Ijaye, Yorubaland",
      description:
        "Are-Ona-Kakanfo (Generalissimo) of the Yoruba and Ologun (war chief) of Ijaye. One of the most formidable military commanders in Yoruba history, known for his iron discipline and strategic genius.",
      achievements:
        "Defended Yoruba sovereignty for decades; led Ijaye War (1860–1862); famous for his large standing army and innovative use of firearms.",
    },
    {
      name: "Latoosa",
      yorubaName: "Aare Latoosa",
      period: "19th century (died 1895)",
      origin: "Ibadan",
      description:
        "The last great Aare-Ona-Kakanfo and supreme military commander of Ibadan. A brilliant but complex leader who expanded Ibadan's power to its zenith before the Kiriji War.",
      achievements:
        "Conquered vast territories; led Ibadan armies to peak power; central figure in the Ekitiparapo/Kiriji War conflicts.",
    },
    {
      name: "Oluyole",
      yorubaName: "Basorun Oluyole",
      period: "19th century (died 1847)",
      origin: "Ibadan",
      description:
        "One of Ibadan's greatest early leaders and military tacticians. Known for consolidating Ibadan's power and expanding its territory after the fall of Old Oyo.",
      achievements:
        "Established Ibadan's dominance in Yorubaland; repelled Fulani advances; known for wise governance alongside military prowess.",
    },
    {
      name: "Ogedengbe",
      yorubaName: "Ogedengbe Agbogungboro",
      period: "19th century (c. 1826–1910)",
      origin: "Ilesa, Ekiti / Ijesa",
      description:
        "Legendary military leader of the Ijesa people. Leader of the Ekitiparapo alliance that fought against Ibadan's hegemony. His name means 'the one whose arrival shakes the battlefield'.",
      achievements:
        "Led the Kiriji War (1878–1893); united Ekiti and Ijesa peoples; resisted both Ibadan and colonial forces for years.",
    },
    {
      name: "Iba Oduduwa",
      yorubaName: "Oduduwa",
      period: "Legendary / Mythical antiquity",
      origin: "Ile-Ife",
      description:
        "The ancestral progenitor of the Yoruba people. Descended from heaven (Orun) on a chain, bringing a calabash of sand and an iron staff to create dry land at Ile-Ife, the sacred cradle of Yoruba civilization.",
      achievements:
        "Created the world (according to Yoruba cosmology); fathered the royal dynasties of all Yoruba kingdoms; buried at Ile-Ife.",
    },
    {
      name: "Sango",
      yorubaName: "Sango (Jakuta)",
      period: "Legendary — 4th Alaafin of Oyo",
      origin: "Old Oyo",
      description:
        "The fourth Alaafin (king) of Oyo who later became deified as the Orisha (deity) of thunder, lightning, and justice. Feared for his supernatural power and fierce temper.",
      achievements:
        "Expanded Old Oyo Empire; became one of the most widely worshipped Yoruba deities; his worship spread to Brazil, Cuba, and the Caribbean through the diaspora.",
    },
    {
      name: "Afonja",
      yorubaName: "Afonja",
      period: "Late 18th – early 19th century",
      origin: "Ilorin",
      description:
        "Are-Ona-Kakanfo who revolted against Old Oyo, allied with Fulani jihadists, and inadvertently triggered the fall of the Old Oyo Empire. A tragic and complex figure.",
      achievements:
        "Commanded the most powerful army of Old Oyo; his actions reshaped all of West African history, leading to the birth of the Ilorin Emirate.",
    },
    {
      name: "Lisabi",
      yorubaName: "Lisabi Agbongbo Akala",
      period: "Late 18th century",
      origin: "Abeokuta / Egba",
      description:
        "Hero of the Egba people who organised the famous Egba revolt against Oyo oppression. He secretly formed the Ogboni-like society Oro among farmers to overthrow Oyo's tax collectors.",
      achievements:
        "Led the Egba Liberation (c. 1774); killed all Oyo ajele (tax collectors) in one night; became national hero of the Egba and Abeokuta.",
    },
    {
      name: "Toyeje",
      yorubaName: "Are Toyeje",
      period: "18th century",
      origin: "Ogbomoso",
      description:
        "Renowned Are-Ona-Kakanfo and defender of Ogbomoso against Fulani invasions. His bravery helped keep Ogbomoso one of the few Yoruba towns never conquered by the Fulani.",
      achievements:
        "Defended Ogbomoso repeatedly against Fulani cavalry; rallied Yoruba towns in alliance against northern expansion.",
    },
    {
      name: "Adegunle Matiku",
      yorubaName: "Adegunle Matiku",
      period: "19th century",
      origin: "Ibadan",
      description:
        "A renowned Ibadan war chief who fought in numerous campaigns to defend and expand Ibadan territory during the turbulent 19th century.",
      achievements: "Served in multiple wars; known for personal bravery and loyalty to Ibadan.",
    },
  ];

  for (let i = 0; i < warriors.length; i++) {
    const existing = await prisma.warrior.findFirst({ where: { name: warriors[i].name } });
    if (!existing) {
      await prisma.warrior.create({ data: warriors[i] });
    }
  }
  console.log(`✓ Seeded ${warriors.length} warriors`);

  // ── PLACES ───────────────────────────────────────────────────────────────
  const places = [
    // Ibadan
    {
      name: "Mapo Hall",
      yorubaName: "Mapo",
      location: "Ibadan, Oyo State",
      description:
        "The iconic colonial-era community hall built in 1929, sitting atop Mapo Hill. It is the symbol of Ibadan and one of the most recognisable landmarks in all of Yorubaland.",
      significance: "Symbol of Ibadan; used for major civic and cultural events for nearly a century.",
      category: "landmark",
      isIbadan: true,
    },
    {
      name: "Bower's Tower",
      yorubaName: "Idi Ape",
      location: "Ibadan, Oyo State",
      description:
        "A tower erected in 1936 in honour of Captain Robert Lister Bower, the first British Resident of Ibadan. Located on Oke Are hill, it offers panoramic views of the city.",
      significance: "Panoramic viewpoint; historical colonial landmark in Ibadan.",
      category: "landmark",
      isIbadan: true,
    },
    {
      name: "Cocoa House",
      yorubaName: "Ile Koko",
      location: "Ibadan, Oyo State",
      description:
        "Built in 1965, Cocoa House was the first skyscraper in Nigeria and West Africa, funded by cocoa proceeds. A symbol of Yoruba enterprise and post-independence ambition.",
      significance: "First skyscraper in West Africa; symbol of Ibadan's commercial strength.",
      category: "landmark",
      isIbadan: true,
    },
    {
      name: "Dugbe Market",
      yorubaName: "Oja Dugbe",
      location: "Ibadan, Oyo State",
      description:
        "One of the largest and most vibrant markets in Ibadan. A hub of commerce, culture, and daily life, selling everything from fabrics and food to electronics.",
      significance: "Central commercial hub; cultural meeting point for the city.",
      category: "market",
      isIbadan: true,
    },
    {
      name: "University of Ibadan",
      yorubaName: "Ile-eko Giga Ibadan",
      location: "Ibadan, Oyo State",
      description:
        "Founded in 1948, the University of Ibadan is Nigeria's oldest and most prestigious university. Its botanical gardens, museum, and zoo are also cultural attractions.",
      significance: "First and oldest university in Nigeria; centre of African scholarship.",
      category: "landmark",
      isIbadan: true,
    },
    {
      name: "Ibadan City Wall",
      yorubaName: "Odi Ilu Ibadan",
      location: "Ibadan, Oyo State",
      description:
        "Remnants of the ancient defensive wall built around Ibadan in the 19th century to protect the city during the turbulent Yoruba civil wars.",
      significance: "Living archaeological evidence of Ibadan's military history.",
      category: "landmark",
      isIbadan: true,
    },
    {
      name: "Oke Ibadan Shrine",
      yorubaName: "Ori Oke Ibadan",
      location: "Ibadan, Oyo State",
      description:
        "Sacred hilltop shrine associated with the Oke Ibadan festival, one of the oldest traditional festivals in Ibadan celebrating the founding of the city.",
      significance: "Sacred site; centre of annual Oke Ibadan festival.",
      category: "sacred",
      isIbadan: true,
    },
    {
      name: "Eleyele Dam",
      yorubaName: "Omi Eleyele",
      location: "Ibadan, Oyo State",
      description:
        "A scenic reservoir and dam on the outskirts of Ibadan, built to supply water to the city. A popular recreational site for residents.",
      significance: "Major water supply; recreational landmark.",
      category: "natural",
      isIbadan: true,
    },
    // Broader Yoruba
    {
      name: "Ile-Ife",
      yorubaName: "Ile-Ife (Ife)",
      location: "Osun State",
      description:
        "The cradle of Yoruba civilisation where Oduduwa descended from heaven. Home to the Ooni of Ife, sacred groves, and world-famous Ife bronzes.",
      significance: "Spiritual and cultural capital of all Yorubaland; birthplace of Yoruba civilisation.",
      category: "sacred",
      isIbadan: false,
    },
    {
      name: "Olumo Rock",
      yorubaName: "Olumo",
      location: "Abeokuta, Ogun State",
      description:
        "A massive ancient rock formation in Abeokuta that provided shelter and sanctuary to the Egba people during the inter-tribal wars of the 19th century.",
      significance: "Symbol of Egba strength and resilience; natural fortress and cultural monument.",
      category: "natural",
      isIbadan: false,
    },
    {
      name: "Oyo Palace (Alaafin's Palace)",
      yorubaName: "Afin Alaafin Oyo",
      location: "Oyo, Oyo State",
      description:
        "The royal palace of the Alaafin of Oyo, successor to the rulers of the old Oyo Empire. A living centre of Yoruba royal tradition and governance.",
      significance: "Seat of the most powerful Yoruba royal dynasty; custodian of Yoruba culture.",
      category: "palace",
      isIbadan: false,
    },
    {
      name: "Osun-Osogbo Sacred Grove",
      yorubaName: "Igbo Osun",
      location: "Osogbo, Osun State",
      description:
        "A UNESCO World Heritage Site and sacred forest along the Osun River, dedicated to the Yoruba goddess Osun. Contains shrines, sculptures, and art.",
      significance: "UNESCO World Heritage Site; centre of the Osun-Osogbo festival drawing pilgrims globally.",
      category: "sacred",
      isIbadan: false,
    },
    {
      name: "Sungbo's Eredo",
      yorubaName: "Eredo Sungbo",
      location: "Ijebu-Ode, Ogun State",
      description:
        "One of the largest pre-colonial earthworks in Africa — a 160km network of ditches and ramparts built in the 10th century, possibly by a Yoruba queen named Bilikisu Sungbo.",
      significance: "Largest ancient earthwork in sub-Saharan Africa; evidence of advanced Yoruba civilization.",
      category: "landmark",
      isIbadan: false,
    },
    {
      name: "Idanre Hills",
      yorubaName: "Oke Idanre",
      location: "Idanre, Ondo State",
      description:
        "A UNESCO tentative World Heritage Site, Idanre Hills features ancient shrines, royal palaces, a court house, and farm settlements on spectacular rocky outcrops.",
      significance: "Archaeological and natural wonder; ancient seat of Yoruba kingdom.",
      category: "natural",
      isIbadan: false,
    },
  ];

  for (const place of places) {
    const existing = await prisma.place.findFirst({ where: { name: place.name } });
    if (!existing) {
      await prisma.place.create({ data: place });
    }
  }
  console.log(`✓ Seeded ${places.length} places`);

  // ── YORUBA NUMBERS ───────────────────────────────────────────────────────
  const numbers = [
    { number: 1, yoruba: "ọkan", phonetic: "OH-kan", note: "base" },
    { number: 2, yoruba: "eji / meji", phonetic: "EH-ji", note: "base" },
    { number: 3, yoruba: "ẹta / mẹta", phonetic: "EH-ta", note: "base" },
    { number: 4, yoruba: "ẹrin / mẹrin", phonetic: "EH-rin", note: "base" },
    { number: 5, yoruba: "àrún / márùn", phonetic: "AH-run", note: "base" },
    { number: 6, yoruba: "ẹfà / mẹfa", phonetic: "EH-fa", note: "base" },
    { number: 7, yoruba: "èje / mẹje", phonetic: "EH-jeh", note: "base" },
    { number: 8, yoruba: "ẹjọ / mẹjọ", phonetic: "EH-jo", note: "base" },
    { number: 9, yoruba: "ẹsán / mẹsan", phonetic: "EH-san", note: "base" },
    { number: 10, yoruba: "ẹwá / mẹwa", phonetic: "EH-wa", note: "base" },
    { number: 11, yoruba: "ọkanlá", phonetic: "oh-kan-LA", note: "10 + 1" },
    { number: 12, yoruba: "ejìlá", phonetic: "eh-ji-LA", note: "10 + 2" },
    { number: 13, yoruba: "ẹtàlá", phonetic: "eh-ta-LA", note: "10 + 3" },
    { number: 14, yoruba: "ẹrìnlá", phonetic: "eh-rin-LA", note: "10 + 4" },
    { number: 15, yoruba: "ẹẹdógún", phonetic: "ee-DOH-gun", note: "20 - 5" },
    { number: 16, yoruba: "ẹẹrìndínlógún", phonetic: "ee-rin-DIN-loh-gun", note: "20 - 4" },
    { number: 17, yoruba: "ẹtàdínlógún", phonetic: "eh-ta-DIN-loh-gun", note: "20 - 3" },
    { number: 18, yoruba: "ejìdínlógún", phonetic: "eh-ji-DIN-loh-gun", note: "20 - 2" },
    { number: 19, yoruba: "ọkàndínlógún", phonetic: "oh-kan-DIN-loh-gun", note: "20 - 1" },
    { number: 20, yoruba: "ogún", phonetic: "OH-gun", note: "base 20" },
    { number: 30, yoruba: "ọgbọ̀n", phonetic: "oh-GBON", note: "base 30" },
    { number: 40, yoruba: "ogójì", phonetic: "oh-GOH-ji", note: "2 × 20" },
    { number: 50, yoruba: "àádọ́ta", phonetic: "ah-DOH-ta", note: "60 - 10" },
    { number: 60, yoruba: "ọgọ́ta", phonetic: "oh-GOH-ta", note: "3 × 20" },
    { number: 70, yoruba: "àádọ́rin", phonetic: "ah-DOH-rin", note: "80 - 10" },
    { number: 80, yoruba: "ọgọ́rin", phonetic: "oh-GOH-rin", note: "4 × 20" },
    { number: 90, yoruba: "àádọ́rùn-ún", phonetic: "ah-DOH-run", note: "100 - 10" },
    { number: 100, yoruba: "ọgọ́rùn-ún", phonetic: "oh-GOH-run", note: "5 × 20" },
    { number: 200, yoruba: "igba", phonetic: "EE-gba", note: "10 × 20" },
    { number: 400, yoruba: "irinwó", phonetic: "ee-rin-WOH", note: "20 × 20" },
    { number: 1000, yoruba: "ẹgbẹ̀rún", phonetic: "eh-gbeh-RUN", note: "50 × 20" },
  ];

  for (const num of numbers) {
    await prisma.numberWord.upsert({
      where: { number: num.number },
      update: num,
      create: num,
    });
  }
  console.log(`✓ Seeded ${numbers.length} number words`);

  console.log("\n🎉 Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
