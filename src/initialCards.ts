import { Flashcard } from './types';

export const INITIAL_CARDS: Flashcard[] = [
  // MASCULINE ENDINGS (-ismus, -ner, -ich, -ig, -ling, -or, -ant, -ent, -ist, -eur)
  {
    id: 'm1',
    ending: '-ismus',
    gender: 'masculine',
    meaning: 'Used for beliefs, theories, systems, and clinical terms. Derived from Latin/Greek.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively masculine (100% exception-free).',
    exceptionsText: 'None. All abstract words and concepts ending in -ismus are masculine.',
    examples: [
      { 
        id: 'm1-e1', 
        german: 'der Optimismus', 
        english: 'the optimism',
        sentenceGerman: 'Der Optimismus hilft in schwierigen Zeiten.',
        sentenceEnglish: 'Optimism helps in difficult times.'
      },
      { 
        id: 'm1-e2', 
        german: 'der Realismus', 
        english: 'the realism',
        sentenceGerman: 'Wir brauchen mehr Realismus bei diesem Plan.',
        sentenceEnglish: 'We need more realism with this plan.'
      },
      { 
        id: 'm1-e3', 
        german: 'der Tourismus', 
        english: 'the tourism',
        sentenceGerman: 'Der Tourismus ist wichtig für die Wirtschaft.',
        sentenceEnglish: 'Tourism is important for the economy.'
      }
    ]
  },
  {
    id: 'm2',
    ending: '-ner',
    gender: 'masculine',
    meaning: 'Typically describes people belonging to a profession, background, or group.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly masculine suffix for male actors; feminine counterpart is always -nerin.',
    exceptionsText: 'None for masculine agent nouns (e.g. der Rentner, der Gärtner). Female equivalents end in -nerin (e.g. die Gärtnerin).',
    examples: [
      { 
        id: 'm2-e1', 
        german: 'der Rentner', 
        english: 'the pensioner',
        sentenceGerman: 'Mein Nachbar ist ein aktiver Rentner.',
        sentenceEnglish: 'My neighbor is an active pensioner.'
      },
      { 
        id: 'm2-e2', 
        german: 'der Gärtner', 
        english: 'the gardener',
        sentenceGerman: 'Der Gärtner schneidet die Rosen im Garten.',
        sentenceEnglish: 'The gardener prunes the roses in the garden.'
      },
      { 
        id: 'm2-e3', 
        german: 'der Partner', 
        english: 'the partner',
        sentenceGerman: 'Er ist ein zuverlässiger Partner im Geschäft.',
        sentenceEnglish: 'He is a reliable partner in business.'
      }
    ]
  },
  {
    id: 'm3',
    ending: '-ich',
    gender: 'masculine',
    meaning: 'A native German suffix denoting animals, objects, and people.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly masculine.',
    exceptionsText: 'Very few exceptions such as: das Reisig (brushwood), das Erdreich (soil - compounds of neuter "Reich" like das Königreich).',
    examples: [
      { 
        id: 'm3-e1', 
        german: 'der Teppich', 
        english: 'the carpet',
        sentenceGerman: 'Der bunte Teppich liegt im Wohnzimmer.',
        sentenceEnglish: 'The colorful carpet lies in the living room.'
      },
      { 
        id: 'm3-e2', 
        german: 'der Pfirsich', 
        english: 'the peach',
        sentenceGerman: 'Der frische Pfirsich schmeckt sehr süß.',
        sentenceEnglish: 'The fresh peach tastes very sweet.'
      },
      { 
        id: 'm3-e3', 
        german: 'der Kranich', 
        english: 'the crane',
        sentenceGerman: 'Der kranich fliegt im Herbst nach Süden.',
        sentenceEnglish: 'The crane flies south in autumn.'
      }
    ]
  },
  {
    id: 'm4',
    ending: '-ig',
    gender: 'masculine',
    meaning: 'Nouns formed from adjectives or describing substances and status.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly masculine.',
    exceptionsText: 'Few exceptions like: das Reisig (brushwood), das Venedig (Venice - proper noun). Most common nouns like Honig and König are masculine.',
    examples: [
      { 
        id: 'm4-e1', 
        german: 'der Honig', 
        english: 'the honey',
        sentenceGerman: 'Ich esse morgens gerne Brot mit Honig.',
        sentenceEnglish: 'I like to eat bread with honey in the morning.'
      },
      { 
        id: 'm4-e2', 
        german: 'der König', 
        english: 'the king',
        sentenceGerman: 'Der König regiert über das ganze Land.',
        sentenceEnglish: 'The king rules over the entire country.'
      },
      { 
        id: 'm4-e3', 
        german: 'der Essig', 
        english: 'the vinegar',
        sentenceGerman: 'Ich mische Essig und Öl für den Salat.',
        sentenceEnglish: 'I mix vinegar and oil for the salad.'
      }
    ]
  },
  {
    id: 'm5',
    ending: '-ling',
    gender: 'masculine',
    meaning: 'Denotes persons with specific characteristics, animals, or nature-related terms.',
    exclusivity: 'mostly',
    exclusivityText: 'Overwhelmingly masculine.',
    exceptionsText: 'Very rare non-masculine exceptions like: die Reling (ship\'s railing). Note: "das Ding" (thing) or "das Messing" (brass) are not formed via suffix -ling.',
    examples: [
      { 
        id: 'm5-e1', 
        german: 'der Schmetterling', 
        english: 'the butterfly',
        sentenceGerman: 'Ein schöner Schmetterling sitzt auf der Blume.',
        sentenceEnglish: 'A beautiful butterfly is sitting on the flower.'
      },
      { 
        id: 'm5-e2', 
        german: 'der Lehrling', 
        english: 'the apprentice',
        sentenceGerman: 'Der Lehrling lernt heute, wie man Holz schneidet.',
        sentenceEnglish: 'The apprentice is learning today how to cut wood.'
      },
      { 
        id: 'm5-e3', 
        german: 'der Frühling', 
        english: 'the spring',
        sentenceGerman: 'Im Frühling blühen alle bunten Blumen.',
        sentenceEnglish: 'In spring, all the colorful flowers bloom.'
      }
    ]
  },
  {
    id: 'm6',
    ending: '-or',
    gender: 'masculine',
    meaning: 'Mainly foreign-derived words denoting devices, technical functions, or professions.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly masculine (Latin loanwords).',
    exceptionsText: 'Exceptions are compound nouns of other genders like: das Gegentor (conceded goal - from das Tor), das Labor (laboratory - neuter).',
    examples: [
      { 
        id: 'm6-e1', 
        german: 'der Motor', 
        english: 'the engine / motor',
        sentenceGerman: 'Der Motor des Autos springt nicht an.',
        sentenceEnglish: 'The car engine won\'t start.'
      },
      { 
        id: 'm6-e2', 
        german: 'der Reaktor', 
        english: 'the reactor',
        sentenceGerman: 'Der Reaktor erzeugt sauberen Strom.',
        sentenceEnglish: 'The reactor generates clean electricity.'
      },
      { 
        id: 'm6-e3', 
        german: 'der Professor', 
        english: 'the professor',
        sentenceGerman: 'Der Professor erklärt die schwierige Formel.',
        sentenceEnglish: 'The professor explains the difficult formula.'
      }
    ]
  },
  {
    id: 'm7',
    ending: '-ant',
    gender: 'masculine',
    meaning: 'Foreign loanwords describing active participants, professions, or physical states.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively masculine (Latin -ans agent noun origin).',
    exceptionsText: 'None for agent nouns. Female equivalent suffix is always -antin (e.g. die Praktikantin).',
    examples: [
      { 
        id: 'm7-e1', 
        german: 'der Elefant', 
        english: 'the elephant',
        sentenceGerman: 'Der große Elefant trinkt am Fluss Wasser.',
        sentenceEnglish: 'The large elephant drinks water at the river.'
      },
      { 
        id: 'm7-e2', 
        german: 'der Praktikant', 
        english: 'the intern',
        sentenceGerman: 'Der Praktikant sammelt erste Erfahrungen im Büro.',
        sentenceEnglish: 'The intern gathers first experiences in the office.'
      },
      { 
        id: 'm7-e3', 
        german: 'der Musikant', 
        english: 'the musician',
        sentenceGerman: 'Ein fröhlicher Musikant spielt auf der Straße.',
        sentenceEnglish: 'A cheerful musician plays on the street.'
      }
    ]
  },
  {
    id: 'm8',
    ending: '-ent',
    gender: 'masculine',
    meaning: 'Latin-derived nouns representing active agents, professions, or scientific terms.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly masculine.',
    exceptionsText: 'Neuter exceptions exist representing things or concepts, such as: das Patent (patent), das Talent (talent), das Prozent (percent).',
    examples: [
      { 
        id: 'm8-e1', 
        german: 'der Student', 
        english: 'the student',
        sentenceGerman: 'Der fleißige Student lernt für die Prüfung.',
        sentenceEnglish: 'The diligent student studies for the exam.'
      },
      { 
        id: 'm8-e2', 
        german: 'der Patient', 
        english: 'the patient',
        sentenceGerman: 'Der Patient wartet auf den netten Arzt.',
        sentenceEnglish: 'The patient is waiting for the nice doctor.'
      },
      { 
        id: 'm8-e3', 
        german: 'der Absolvent', 
        english: 'the graduate',
        sentenceGerman: 'Der Absolvent feiert seinen erfolgreichen Abschluss.',
        sentenceEnglish: 'The graduate is celebrating their successful graduation.'
      }
    ]
  },
  {
    id: 'm9',
    ending: '-ist',
    gender: 'masculine',
    meaning: 'Describes persons with specific beliefs, attributes, or professions (Greek-derived).',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively masculine for male persons.',
    exceptionsText: 'None for male persons. Female counterpart ends in -istin (e.g. die Touristin).',
    examples: [
      {
        id: 'm9-e1',
        german: 'der Tourist',
        english: 'the tourist',
        sentenceGerman: 'Der Tourist fotografiert die alte Kirche.',
        sentenceEnglish: 'The tourist takes a picture of the old church.'
      },
      {
        id: 'm9-e2',
        german: 'der Polizist',
        english: 'the policeman',
        sentenceGerman: 'Der Polizist regelt den Verkehr auf der Straße.',
        sentenceEnglish: 'The policeman directs the traffic on the street.'
      },
      {
        id: 'm9-e3',
        german: 'der Spezialist',
        english: 'the specialist',
        sentenceGerman: 'Der Spezialist findet schnell den Fehler.',
        sentenceEnglish: 'The specialist quickly finds the error.'
      }
    ]
  },
  {
    id: 'm10',
    ending: '-eur',
    gender: 'masculine',
    meaning: 'French-derived occupational titles and technical roles.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively masculine for male actors.',
    exceptionsText: 'None. Female equivalent ends in -euse (e.g. die Friseuse / die Friseurin).',
    examples: [
      {
        id: 'm10-e1',
        german: 'der Friseur',
        english: 'the hairdresser',
        sentenceGerman: 'Der Friseur schneidet die Haare sehr gut.',
        sentenceEnglish: 'The hairdresser cuts hair very well.'
      },
      {
        id: 'm10-e2',
        german: 'der Ingenieur',
        english: 'the engineer',
        sentenceGerman: 'Der Ingenieur plant eine neue Brücke.',
        sentenceEnglish: 'The engineer is planning a new bridge.'
      },
      {
        id: 'm10-e3',
        german: 'der Regisseur',
        english: 'the director (movie/theater)',
        sentenceGerman: 'Der berühmte Regisseur leitet das neue Theaterstück.',
        sentenceEnglish: 'The famous director directs the new play.'
      }
    ]
  },

  // FEMININE ENDINGS (-ung, -heit, -keit, -schaft, -ei, -in, -ion, -tät, -ur, -ade, -age, -anz, -enz, -ie, -ik)
  {
    id: 'f1',
    ending: '-ung',
    gender: 'feminine',
    meaning: 'Formed from verbs to represent abstract activities, organizations, or collective items.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively feminine (100% exception-free as a suffix).',
    exceptionsText: 'None. (Note: "der Schwung" (momentum), "der Sprung" (jump), and "der Dung" (dung) are root nouns, not nouns formed with the suffix -ung).',
    examples: [
      { 
        id: 'f1-e1', 
        german: 'die Zeitung', 
        english: 'the newspaper',
        sentenceGerman: 'Ich lese jeden Morgen die Zeitung.',
        sentenceEnglish: 'I read the newspaper every morning.'
      },
      { 
        id: 'f1-e2', 
        german: 'die Übung', 
        english: 'the exercise / practice',
        sentenceGerman: 'Die Übung macht den Meister.',
        sentenceEnglish: 'Practice makes perfect.'
      },
      { 
        id: 'f1-e3', 
        german: 'die Wohnung', 
        english: 'the apartment',
        sentenceGerman: 'Ihre neue Wohnung hat einen schönen Balkon.',
        sentenceEnglish: 'Her new apartment has a beautiful balcony.'
      }
    ]
  },
  {
    id: 'f2',
    ending: '-heit',
    gender: 'feminine',
    meaning: 'Turns adjectives into abstract nouns describing a state of being or collectivity.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively feminine (100% exception-free).',
    exceptionsText: 'None. All abstract nouns ending in -heit are feminine.',
    examples: [
      { 
        id: 'f2-e1', 
        german: 'die Freiheit', 
        english: 'the freedom',
        sentenceGerman: 'Freiheit ist das höchste Gut der Menschen.',
        sentenceEnglish: 'Freedom is humanity\'s highest good.'
      },
      { 
        id: 'f2-e2', 
        german: 'die Schönheit', 
        english: 'the beauty',
        sentenceGerman: 'Die Schönheit der Natur ist unendlich.',
        sentenceEnglish: 'The beauty of nature is infinite.'
      },
      { 
        id: 'f2-e3', 
        german: 'die Wahrheit', 
        english: 'the truth',
        sentenceGerman: 'Die Wahrheit kommt am Ende immer ans Licht.',
        sentenceEnglish: 'The truth always comes to light in the end.'
      }
    ]
  },
  {
    id: 'f3',
    ending: '-keit',
    gender: 'feminine',
    meaning: 'Functions identically to -heit, applied to adjectives ending in -ig, -bar, -lich, -sam.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively feminine (100% exception-free).',
    exceptionsText: 'None. All abstract nouns ending in -keit are feminine.',
    examples: [
      { 
        id: 'f3-e1', 
        german: 'die Möglichkeit', 
        english: 'the possibility / opportunity',
        sentenceGerman: 'Es gibt immer eine Möglichkeit für eine Lösung.',
        sentenceEnglish: 'There is always an opportunity for a solution.'
      },
      { 
        id: 'f3-e2', 
        german: 'die Höflichkeit', 
        english: 'the politeness / courtesy',
        sentenceGerman: 'Höflichkeit öffnet viele Türen im Leben.',
        sentenceEnglish: 'Politeness opens many doors in life.'
      },
      { 
        id: 'f3-e3', 
        german: 'die Geschwindigkeit', 
        english: 'the speed',
        sentenceGerman: 'Die Geschwindigkeit auf dieser Straße ist begrenzt.',
        sentenceEnglish: 'The speed on this road is limited.'
      }
    ]
  },
  {
    id: 'f4',
    ending: '-schaft',
    gender: 'feminine',
    meaning: 'Describes status, relationships, collective bodies, or values.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively feminine suffix.',
    exceptionsText: 'None. (Note: "der Schaft" (shaft) or "das Geschäft" (business) are root nouns, not built with the suffix -schaft).',
    examples: [
      { 
        id: 'f4-e1', 
        german: 'die Freundschaft', 
        english: 'the friendship',
        sentenceGerman: 'Eine echte Freundschaft hält ein ganzes Leben.',
        sentenceEnglish: 'A true friendship lasts a lifetime.'
      },
      { 
        id: 'f4-e2', 
        german: 'die Gesellschaft', 
        english: 'the society / company',
        sentenceGerman: 'Wir leben in einer modernen Gesellschaft.',
        sentenceEnglish: 'We live in a modern society.'
      },
      { 
        id: 'f4-e3', 
        german: 'die Mannschaft', 
        english: 'the team',
        sentenceGerman: 'Die Mannschaft feiert ihren großen Sieg.',
        sentenceEnglish: 'The team celebrates its great victory.'
      }
    ]
  },
  {
    id: 'f5',
    ending: '-ei',
    gender: 'feminine',
    meaning: 'Indicates specialized shops, repetitive actions, locations, or bad behaviors.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively feminine suffix.',
    exceptionsText: 'None. (Note: "das Ei" (egg) or "der Brei" (porridge) are simple root nouns, not the suffix -ei).',
    examples: [
      { 
        id: 'f5-e1', 
        german: 'die Bäckerei', 
        english: 'the bakery',
        sentenceGerman: 'Die Bäckerei öffnet jeden Morgen um sechs Uhr.',
        sentenceEnglish: 'The bakery opens every morning at six o\'clock.'
      },
      { 
        id: 'f5-e2', 
        german: 'die Bücherei', 
        english: 'the library',
        sentenceGerman: 'In der Bücherei kann man kostenlos Bücher leihen.',
        sentenceEnglish: 'In the library, you can borrow books for free.'
      },
      { 
        id: 'f5-e3', 
        german: 'die Malerei', 
        english: 'the painting / art of painting',
        sentenceGerman: 'Die abstrakte Malerei interessiert mich sehr.',
        sentenceEnglish: 'Abstract painting interests me a lot.'
      }
    ]
  },
  {
    id: 'f6',
    ending: '-in',
    gender: 'feminine',
    meaning: 'The universal suffix to turn masculine agent nouns/professions into their female equivalents.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively feminine suffix.',
    exceptionsText: 'None. (Note: "der Kamin" (fireplace), "das Benzin" (petrol), or "der Pinguin" (penguin) are root words or chemical terms, not the suffix -in).',
    examples: [
      { 
        id: 'f6-e1', 
        german: 'die Lehrerin', 
        english: 'the female teacher',
        sentenceGerman: 'Die Lehrerin hilft den Schülern beim Lernen.',
        sentenceEnglish: 'The teacher helps the students study.'
      },
      { 
        id: 'f6-e2', 
        german: 'die Ärztin', 
        english: 'the female doctor',
        sentenceGerman: 'Die Ärztin untersucht das verletzte Knie.',
        sentenceEnglish: 'The doctor examines the injured knee.'
      },
      { 
        id: 'f6-e3', 
        german: 'die Freundin', 
        english: 'the female friend',
        sentenceGerman: 'Meine Freundin wohnt in einer anderen Stadt.',
        sentenceEnglish: 'My friend lives in another city.'
      }
    ]
  },
  {
    id: 'f7',
    ending: '-ion',
    gender: 'feminine',
    meaning: 'Foreign words ending in -ion, usually describing abstract processes, organizations, or concepts.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly feminine (98%+ of Latin-derived abstract nouns).',
    exceptionsText: 'Exceptions include: der Spion (spy - masculine), der Skorpion (scorpion - masculine), das Stadion (stadium - neuter).',
    examples: [
      { 
        id: 'f7-e1', 
        german: 'die Station', 
        english: 'the station / ward',
        sentenceGerman: 'Die nächste Station der U-Bahn ist weit weg.',
        sentenceEnglish: 'The next subway station is far away.'
      },
      { 
        id: 'f7-e2', 
        german: 'die Diskussion', 
        english: 'the discussion',
        sentenceGerman: 'Die spannende Diskussion dauerte zwei Stunden.',
        sentenceEnglish: 'The exciting discussion lasted two hours.'
      },
      { 
        id: 'f7-e3', 
        german: 'die Situation', 
        english: 'the situation',
        sentenceGerman: 'Wir müssen die schwierige Situation ruhig bewerten.',
        sentenceEnglish: 'We need to assess the difficult situation calmly.'
      }
    ]
  },
  {
    id: 'f8',
    ending: '-tät',
    gender: 'feminine',
    meaning: 'Foreign-derived loanwords corresponding to English "-ity". Indicates qualities or attributes.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively feminine (100% exception-free).',
    exceptionsText: 'None. All foreign words ending in -tät are feminine.',
    examples: [
      { 
        id: 'f8-e1', 
        german: 'die Qualität', 
        english: 'the quality',
        sentenceGerman: 'Gute Qualität ist oft teurer, aber lohnt sich.',
        sentenceEnglish: 'Good quality is often more expensive, but worth it.'
      },
      { 
        id: 'f8-e2', 
        german: 'die Universität', 
        english: 'the university',
        sentenceGerman: 'Sie studiert Medizin an der Universität München.',
        sentenceEnglish: 'She studies medicine at the University of Munich.'
      },
      { 
        id: 'f8-e3', 
        german: 'die Aktivität', 
        english: 'the activity',
        sentenceGerman: 'Sport ist eine gesunde Aktivität für den Körper.',
        sentenceEnglish: 'Sports is a healthy activity for the body.'
      }
    ]
  },
  {
    id: 'f9',
    ending: '-ur',
    gender: 'feminine',
    meaning: 'Nouns of foreign origin describing processes, natural features, or specific objects.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly feminine.',
    exceptionsText: 'Exceptions include: der Purpur (purple dye), der Flur (hallway/corridor), das Abitur (final high school exam), das Futur (future tense).',
    examples: [
      { 
        id: 'f9-e1', 
        german: 'die Kultur', 
        english: 'the culture',
        sentenceGerman: 'Wir interessieren uns sehr für fremde Kultur.',
        sentenceEnglish: 'We are very interested in foreign culture.'
      },
      { 
        id: 'f9-e2', 
        german: 'die Natur', 
        english: 'the nature',
        sentenceGerman: 'Wir machen am Wochenende einen Spaziergang in der Natur.',
        sentenceEnglish: 'We take a walk in nature on the weekend.'
      },
      { 
        id: 'f9-e3', 
        german: 'die Tastatur', 
        english: 'the keyboard',
        sentenceGerman: 'Die Tastatur meines Computers ist kabellos.',
        sentenceEnglish: 'The keyboard of my computer is wireless.'
      }
    ]
  },
  {
    id: 'f10',
    ending: '-ade',
    gender: 'feminine',
    meaning: 'French-derived words representing products, actions, or events.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively feminine suffix (100% exception-free).',
    exceptionsText: 'None. (Note: "der Kamerad" (comrade) ends in -ad, not -ade).',
    examples: [
      { 
        id: 'f10-e1', 
        german: 'die Schokolade', 
        english: 'the chocolate',
        sentenceGerman: 'Kinder essen am liebsten süße Schokolade.',
        sentenceEnglish: 'Children prefer to eat sweet chocolate.'
      },
      { 
        id: 'f10-e2', 
        german: 'die Olympiade', 
        english: 'the Olympiad / Olympic games',
        sentenceGerman: 'Die Olympiade findet alle vier Jahre statt.',
        sentenceEnglish: 'The Olympic Games take place every four years.'
      },
      { 
        id: 'f10-e3', 
        german: 'die Marmelade', 
        english: 'the jam',
        sentenceGerman: 'Ich streiche rote Marmelade auf das Brötchen.',
        sentenceEnglish: 'I spread red jam on the bread roll.'
      }
    ]
  },
  {
    id: 'f11',
    ending: '-age',
    gender: 'feminine',
    meaning: 'French loanwords indicating collections, processes, states, or technical structures.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly feminine (French loanwords).',
    exceptionsText: 'Few non-suffix loanwords like: der Teenager (masculine, because of English agent suffix -er), das Image (image/reputation - neuter, from English).',
    examples: [
      { 
        id: 'f11-e1', 
        german: 'die Garage', 
        english: 'the garage',
        sentenceGerman: 'Das Auto steht sicher in der geschlossenen Garage.',
        sentenceEnglish: 'The car is safe in the closed garage.'
      },
      { 
        id: 'f11-e2', 
        german: 'die Massage', 
        english: 'the massage',
        sentenceGerman: 'Eine warme Massage hilft bei Rückenschmerzen.',
        sentenceEnglish: 'A warm massage helps with back pain.'
      },
      { 
        id: 'f11-e3', 
        german: 'die Montage', 
        english: 'the assembly / installation',
        sentenceGerman: 'Die Montage der Möbel war sehr einfach.',
        sentenceEnglish: 'The assembly of the furniture was very easy.'
      }
    ]
  },
  {
    id: 'f12',
    ending: '-anz',
    gender: 'feminine',
    meaning: 'Foreign loanwords equivalent to English "-ance" or "-ancy", expressing qualities or states.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively feminine (100% exception-free).',
    exceptionsText: 'None. All nouns ending in the suffix -anz are feminine.',
    examples: [
      {
        id: 'f12-e1',
        german: 'die Eleganz',
        english: 'the elegance',
        sentenceGerman: 'Ihre Bewegungen hatten eine natürliche Eleganz.',
        sentenceEnglish: 'Her movements had a natural elegance.'
      },
      {
        id: 'f12-e2',
        german: 'die Toleranz',
        english: 'the tolerance',
        sentenceGerman: 'Toleranz ist die Basis für ein friedliches Zusammenleben.',
        sentenceEnglish: 'Tolerance is the basis for peaceful coexistence.'
      },
      {
        id: 'f12-e3',
        german: 'die Bilanz',
        english: 'the balance sheet / review',
        sentenceGerman: 'Die Firma zieht am Jahresende eine positive Bilanz.',
        sentenceEnglish: 'The company draws a positive review at the end of the year.'
      }
    ]
  },
  {
    id: 'f13',
    ending: '-enz',
    gender: 'feminine',
    meaning: 'Latin-derived nouns equivalent to English "-ience" or "-ency", denoting conditions or processes.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly feminine.',
    exceptionsText: 'Rare exceptions like: der Lenz (springtime - archaic poetic root word, not a suffix).',
    examples: [
      {
        id: 'f13-e1',
        german: 'die Konferenz',
        english: 'the conference',
        sentenceGerman: 'Die Konferenz findet nächste Woche in Berlin statt.',
        sentenceEnglish: 'The conference will take place in Berlin next week.'
      },
      {
        id: 'f13-e2',
        german: 'die Differenz',
        english: 'the difference',
        sentenceGerman: 'Wir müssen die kleine Differenz im Bericht klären.',
        sentenceEnglish: 'We need to clarify the small difference in the report.'
      },
      {
        id: 'f13-e3',
        german: 'die Existenz',
        english: 'the existence',
        sentenceGerman: 'Die Existenz von außerirdischem Leben ist unbewiesen.',
        sentenceEnglish: 'The existence of extraterrestrial life is unproven.'
      }
    ]
  },
  {
    id: 'f14',
    ending: '-ie',
    gender: 'feminine',
    meaning: 'Greek/Latin-derived nouns representing academic disciplines, branches of science, or states.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly feminine (French/Greek loanwords).',
    exceptionsText: 'Exceptions include: das Genie (genius - neuter), der/das Junkie (addict - loanword).',
    examples: [
      {
        id: 'f14-e1',
        german: 'die Energie',
        english: 'the energy',
        sentenceGerman: 'Solarenergie ist eine saubere Energie für die Zukunft.',
        sentenceEnglish: 'Solar energy is a clean energy for the future.'
      },
      {
        id: 'f14-e2',
        german: 'die Philosophie',
        english: 'the philosophy',
        sentenceGerman: 'Er liest ein interessantes Buch über Philosophie.',
        sentenceEnglish: 'He is reading an interesting book about philosophy.'
      },
      {
        id: 'f14-e3',
        german: 'die Industrie',
        english: 'the industry',
        sentenceGerman: 'Die Industrie ist wichtig für das Land.',
        sentenceEnglish: 'The industry is important for the country.'
      }
    ]
  },
  {
    id: 'f15',
    ending: '-ik',
    gender: 'feminine',
    meaning: 'Nouns representing arts, sciences, systematic activities, or general concepts.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly feminine.',
    exceptionsText: 'Exceptions include: der Atlantik (Atlantic Ocean), der Pazifik (Pacific Ocean), das Mosaik (mosaic), das Plastik (plastic; note that die Plastik refers to sculpture).',
    examples: [
      {
        id: 'f15-e1',
        german: 'die Musik',
        english: 'the music',
        sentenceGerman: 'Ich höre abends gerne klassische Musik.',
        sentenceEnglish: 'I enjoy listening to classical music in the evenings.'
      },
      {
        id: 'f15-e2',
        german: 'die Politik',
        english: 'the politics',
        sentenceGerman: 'Viele Menschen diskutieren lebhaft über Politik.',
        sentenceEnglish: 'Many people discuss politics in a lively manner.'
      },
      {
        id: 'f15-e3',
        german: 'die Kritik',
        english: 'the criticism / review',
        sentenceGerman: 'Die konstruktive Kritik hat mir sehr geholfen.',
        sentenceEnglish: 'The constructive criticism helped me a lot.'
      }
    ]
  },

  // NEUTRAL ENDINGS (-chen, -lein, -ment, -um, -tum, -o, -ma, -ett)
  {
    id: 'n1',
    ending: '-chen',
    gender: 'neutral',
    meaning: 'The primary diminutive suffix. Turns any noun into its smaller, cute version.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively neuter (100% exception-free).',
    exceptionsText: 'None. Even originally masculine or feminine nouns become neuter when modified with -chen (e.g., die Frau -> das Fräulein/Mädchen).',
    examples: [
      { 
        id: 'n1-e1', 
        german: 'das Mädchen', 
        english: 'the girl',
        sentenceGerman: 'Das kleine Mädchen liest ein schönes Märchen.',
        sentenceEnglish: 'The little girl is reading a beautiful fairy tale.'
      },
      { 
        id: 'n1-e2', 
        german: 'das Brötchen', 
        english: 'the bread roll',
        sentenceGerman: 'Ich kaufe morgens drei frische Brötchen.',
        sentenceEnglish: 'I buy three fresh bread rolls in the morning.'
      },
      { 
        id: 'n1-e3', 
        german: 'das Häuschen', 
        english: 'the cottage / little house',
        sentenceGerman: 'Ein kleines Häuschen steht mitten im Wald.',
        sentenceEnglish: 'A little cottage stands in the middle of the forest.'
      }
    ]
  },
  {
    id: 'n2',
    ending: '-lein',
    gender: 'neutral',
    meaning: 'The secondary, slightly poetic/archaic diminutive suffix. Functions identically to -chen.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively neuter (100% exception-free).',
    exceptionsText: 'None. All diminutive nouns ending in -lein are neuter.',
    examples: [
      { 
        id: 'n2-e1', 
        german: 'das Fräulein', 
        english: 'the miss / young woman',
        sentenceGerman: 'Das Fräulein bediente die Gäste im Cafe.',
        sentenceEnglish: 'The young woman served the guests in the cafe.'
      },
      { 
        id: 'n2-e2', 
        german: 'das Kindlein', 
        english: 'the little child',
        sentenceGerman: 'Das schlafende Kindlein lächelt süß im Traum.',
        sentenceEnglish: 'The sleeping little child smiles sweetly in its dream.'
      },
      { 
        id: 'n2-e3', 
        german: 'das Büchlein', 
        english: 'the booklet / small book',
        sentenceGerman: 'Sie schreibt ihre Notizen in ein kleines Büchlein.',
        sentenceEnglish: 'She writes her notes in a small booklet.'
      }
    ]
  },
  {
    id: 'n3',
    ending: '-ment',
    gender: 'neutral',
    meaning: 'Latin-derived nouns describing objects, substances, actions, or agreements.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly neuter.',
    exceptionsText: 'Exceptions include: der Zement (cement - masculine), der Moment (moment - masculine).',
    examples: [
      { 
        id: 'n3-e1', 
        german: 'das Dokument', 
        english: 'the document',
        sentenceGerman: 'Bitte unterschreiben Sie das wichtige Dokument.',
        sentenceEnglish: 'Please sign the important document.'
      },
      { 
        id: 'n3-e2', 
        german: 'das Instrument', 
        english: 'the musical instrument',
        sentenceGerman: 'Sie lernt, ein neues Instrument zu spielen.',
        sentenceEnglish: 'She is learning to play a new instrument.'
      },
      { 
        id: 'n3-e3', 
        german: 'das Experiment', 
        english: 'the scientific experiment',
        sentenceGerman: 'Das spannende Experiment verlief sehr erfolgreich.',
        sentenceEnglish: 'The exciting experiment was very successful.'
      }
    ]
  },
  {
    id: 'n4',
    ending: '-um',
    gender: 'neutral',
    meaning: 'Latin-derived nouns representing public places, systems, sciences, or dates.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively neuter (Latin origin -um).',
    exceptionsText: 'None for standard Latin loanwords. (Note: "der Konsum" is masculine but is not formed with the -um suffix).',
    examples: [
      { 
        id: 'n4-e1', 
        german: 'das Museum', 
        english: 'the museum',
        sentenceGerman: 'Das Museum zeigt heute eine neue Kunstausstellung.',
        sentenceEnglish: 'The museum is showing a new art exhibition today.'
      },
      { 
        id: 'n4-e2', 
        german: 'das Zentrum', 
        english: 'the center / downtown',
        sentenceGerman: 'Wir treffen uns im geschäftigen Zentrum der Stadt.',
        sentenceEnglish: 'We are meeting in the bustling center of the city.'
      },
      { 
        id: 'n4-e3', 
        german: 'das Datum', 
        english: 'the calendar date',
        sentenceGerman: 'Wie lautet das heutige Datum der Abreise?',
        sentenceEnglish: 'What is today\'s date of departure?'
      }
    ]
  },
  {
    id: 'n5',
    ending: '-tum',
    gender: 'neutral',
    meaning: 'Denotes status, collections, domains, or values.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly neuter.',
    exceptionsText: 'Two notable masculine exceptions: der Reichtum (wealth) and der Irrtum (error). All other words (e.g. das Altertum) are neuter.',
    examples: [
      { 
        id: 'n5-e1', 
        german: 'das Eigentum', 
        english: 'the property',
        sentenceGerman: 'Dieses Haus ist mein privates Eigentum.',
        sentenceEnglish: 'This house is my private property.'
      },
      { 
        id: 'n5-e2', 
        german: 'das Christentum', 
        english: 'the Christianity',
        sentenceGerman: 'Das Christentum ist eine weltweite Religion.',
        sentenceEnglish: 'Christianity is a global religion.'
      },
      { 
        id: 'n5-e3', 
        german: 'das Altertum', 
        english: 'the antiquity / ancient times',
        sentenceGerman: 'Wir studieren die Geschichte im Altertum.',
        sentenceEnglish: 'We study history in ancient times.'
      }
    ]
  },
  {
    id: 'n6',
    ending: '-o',
    gender: 'neutral',
    meaning: 'Loanwords (often Italian/English) or shortened words ending in -o.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly neuter.',
    exceptionsText: 'Exceptions include: der Euro (euro), der Zoo (zoo), der Kakao (cocoa/chocolate drink), der Avocado? No, die Avocado (avocado), die Demo (abbreviation).',
    examples: [
      { 
        id: 'n6-e1', 
        german: 'das Auto', 
        english: 'the car',
        sentenceGerman: 'Das schnelle Auto parkt vor dem Haus.',
        sentenceEnglish: 'The fast car is parking in front of the house.'
      },
      { 
        id: 'n6-e2', 
        german: 'das Kilo', 
        english: 'the kilogram',
        sentenceGerman: 'Bitte geben Sie mir ein Kilo frische Äpfel.',
        sentenceEnglish: 'Please give me a kilogram of fresh apples.'
      },
      { 
        id: 'n6-e3', 
        german: 'das Kino', 
        english: 'the cinema / movie theater',
        sentenceGerman: 'Wir gehen heute Abend zusammen ins Kino.',
        sentenceEnglish: 'We are going to the cinema together tonight.'
      }
    ]
  },
  {
    id: 'n7',
    ending: '-ma',
    gender: 'neutral',
    meaning: 'Nouns of Greek origin describing structures, systems, abstract concepts, or symptoms.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly neuter (Greek loanwords).',
    exceptionsText: 'None for major standard nouns. (Note: "die Firma" ends in -ma but is feminine because of Latin origin).',
    examples: [
      { 
        id: 'n7-e1', 
        german: 'das Thema', 
        english: 'the topic / subject',
        sentenceGerman: 'Das Thema der heutigen Vorlesung ist spannend.',
        sentenceEnglish: 'The topic of today\'s lecture is exciting.'
      },
      { 
        id: 'n7-e2', 
        german: 'das Klima', 
        english: 'the climate',
        sentenceGerman: 'Das milde Klima tut meiner Gesundheit sehr gut.',
        sentenceEnglish: 'The mild climate is very good for my health.'
      },
      { 
        id: 'n7-e3', 
        german: 'das Drama', 
        english: 'the drama',
        sentenceGerman: 'Das traurige Drama rührte das Publikum zu Tränen.',
        sentenceEnglish: 'The sad drama moved the audience to tears.'
      }
    ]
  },
  {
    id: 'n9',
    ending: '-ett',
    gender: 'neutral',
    meaning: 'French/Italian-derived loanwords describing art forms, musical pieces, or functional objects.',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively neuter loanwords.',
    exceptionsText: 'None. All French/Italian loanwords ending in -ett are neuter.',
    examples: [
      {
        id: 'n9-e1',
        german: 'das Ballett',
        english: 'the ballet',
        sentenceGerman: 'Das klassische Ballett tanzt zur Musik von Tschaikowski.',
        sentenceEnglish: 'The classical ballet dances to the music of Tchaikovsky.'
      },
      {
        id: 'n9-e2',
        german: 'das Quartett',
        english: 'the quartet',
        sentenceGerman: 'Das musikalische Quartett spielt ein Stück von Beethoven.',
        sentenceEnglish: 'The musical quartet plays a piece by Beethoven.'
      },
      {
        id: 'n9-e3',
        german: 'das Kabarett',
        english: 'the cabaret / satirical show',
        sentenceGerman: 'Das kritische Kabarett bringt die Zuschauer zum Lachen.',
        sentenceEnglish: 'The critical cabaret makes the audience laugh.'
      }
    ]
  },

  // PLURAL ENDINGS (-leute, -eltern, -ferien, -ien)
  {
    id: 'p1',
    ending: '-leute',
    gender: 'plural',
    meaning: 'The collective plural counterpart for professions ending in -mann (e.g. Kaufmann -> Kaufleute).',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively plural (always plural-only).',
    exceptionsText: 'None. Represents groups of people.',
    examples: [
      { 
        id: 'p1-e1', 
        german: 'die Kaufleute', 
        english: 'the business people / merchants',
        sentenceGerman: 'Die Kaufleute verhandeln über den Preis der Ware.',
        sentenceEnglish: 'The merchants negotiate the price of the goods.'
      },
      { 
        id: 'p1-e2', 
        german: 'die Feuerwehrleute', 
        english: 'the firefighters',
        sentenceGerman: 'Die mutigen Feuerwehrleute löschen das große Feuer.',
        sentenceEnglish: 'The brave firefighters extinguish the big fire.'
      },
      { 
        id: 'p1-e3', 
        german: 'die Handwerkerleute', 
        english: 'the tradespeople',
        sentenceGerman: 'Die Handwerkerleute reparieren das alte Haus.',
        sentenceEnglish: 'The tradespeople repair the old house.'
      }
    ]
  },
  {
    id: 'p2',
    ending: '-eltern',
    gender: 'plural',
    meaning: 'Describes parental groups and parental relations. Always plural-only (Pluraletantum).',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively plural.',
    exceptionsText: 'None.',
    examples: [
      { 
        id: 'p2-e1', 
        german: 'die Großeltern', 
        english: 'the grandparents',
        sentenceGerman: 'Meine Großeltern erzählen Geschichten von früher.',
        sentenceEnglish: 'My grandparents tell stories from the old days.'
      },
      { 
        id: 'p2-e2', 
        german: 'die Schwiegereltern', 
        english: 'the parents-in-law',
        sentenceGerman: 'Ich besuche meine Schwiegereltern am Wochenende.',
        sentenceEnglish: 'I am visiting my parents-in-law at the weekend.'
      },
      { 
        id: 'p2-e3', 
        german: 'die Pflegeeltern', 
        english: 'the foster parents',
        sentenceGerman: 'Die liebevollen Pflegeeltern sorgen für das Kind.',
        sentenceEnglish: 'The loving foster parents care for the child.'
      }
    ]
  },
  {
    id: 'p3',
    ending: '-ferien',
    gender: 'plural',
    meaning: 'Denotes periods of holiday, vacation, or time off. Pluraletantum (plural only).',
    exclusivity: 'exclusive',
    exclusivityText: 'Exclusively plural.',
    exceptionsText: 'None. "die Ferien" is always plural.',
    examples: [
      { 
        id: 'p3-e1', 
        german: 'die Sommerferien', 
        english: 'the summer holidays',
        sentenceGerman: 'Die Sommerferien fangen nächsten Monat an.',
        sentenceEnglish: 'The summer holidays start next month.'
      },
      { 
        id: 'p3-e2', 
        german: 'die Schulferien', 
        english: 'the school holidays',
        sentenceGerman: 'In den Schulferien reisen wir nach Italien.',
        sentenceEnglish: 'During school holidays, we travel to Italy.'
      },
      { 
        id: 'p3-e3', 
        german: 'die Semesterferien', 
        english: 'the semester break',
        sentenceGerman: 'Er arbeitet in den Semesterferien in Hamburg.',
        sentenceEnglish: 'He works in Hamburg during the semester break.'
      }
    ]
  },
  {
    id: 'p4',
    ending: '-ien',
    gender: 'plural',
    meaning: 'Common plural-only collections, medical terms, or substances of foreign origin.',
    exclusivity: 'mostly',
    exclusivityText: 'Mostly plural (loanwords forming plural-only categories).',
    exceptionsText: 'Exceptions include singular neuter words where -ien is part of the root, like: das Spanien (Spain - country name).',
    examples: [
      { 
        id: 'p4-e1', 
        german: 'die Chemikalien', 
        english: 'the chemicals',
        sentenceGerman: 'Diese gefährlichen Chemikalien stehen im Schrank.',
        sentenceEnglish: 'These dangerous chemicals are in the cupboard.'
      },
      { 
        id: 'p4-e2', 
        german: 'die Naturalien', 
        english: 'the natural produce',
        sentenceGerman: 'Die Bauern bezahlten früher mit Naturalien.',
        sentenceEnglish: 'In the past, farmers paid with natural produce.'
      },
      { 
        id: 'p4-e3', 
        german: 'die Personalien', 
        english: 'the personal details',
        sentenceGerman: 'Die Polizei prüft die Personalien des Fahrers.',
        sentenceEnglish: 'The police check the driver\'s personal details.'
      }
    ]
  },

  // MIXED GENDER / SHARED ENDINGS (-nis, -el, -er, -e)
  {
    id: 'x1',
    ending: '-nis',
    gender: 'mixed',
    meaning: 'Shared ending. Highly variable suffix, producing either Neuter or Feminine nouns.',
    exclusivity: 'mixed',
    exclusivityText: 'Shared suffix: can be Neuter (approx. 70%) or Feminine (approx. 30%). No masculine.',
    exceptionsText: 'Feminine examples: die Erlaubnis (permission), die Finsternis (darkness), die Wildnis (wilderness). Neuter examples: das Ergebnis (result), das Geheimnis (secret), das Zeugnis (certificate).',
    examples: [
      {
        id: 'x1-e1',
        german: 'das Ergebnis',
        english: 'the result / outcome (Neuter)',
        sentenceGerman: 'Das sportliche Ergebnis übertraf alle unsere Erwartungen.',
        sentenceEnglish: 'The sporting result exceeded all our expectations.'
      },
      {
        id: 'x1-e2',
        german: 'die Erlaubnis',
        english: 'the permission (Feminine)',
        sentenceGerman: 'Sie hat die Erlaubnis bekommen, früher nach Hause zu gehen.',
        sentenceEnglish: 'She got permission to go home early.'
      },
      {
        id: 'x1-e3',
        german: 'das Geheimnis',
        english: 'the secret (Neuter)',
        sentenceGerman: 'Sie flüstert mir ein wichtiges Geheimnis ins Ohr.',
        sentenceEnglish: 'She whispers an important secret into my ear.'
      }
    ]
  },
  {
    id: 'x2',
    ending: '-el',
    gender: 'mixed',
    meaning: 'Shared ending. Can produce Masculine, Feminine, or Neuter nouns depending on origin and usage.',
    exclusivity: 'mixed',
    exclusivityText: 'Shared suffix: highly variable across Masculine, Feminine, and Neuter.',
    exceptionsText: 'Masculine (approx. 60%): der Schlüssel (key), der Löffel (spoon), der Mantel (coat). Feminine (approx. 25%): die Gabel (fork), die Nadel (needle), die Kartoffel (potato). Neuter (approx. 15%): das Rätsel (riddle), das Schnitzel (cutlet), das Kabel (cable).',
    examples: [
      {
        id: 'x2-e1',
        german: 'der Schlüssel',
        english: 'the key (Masculine)',
        sentenceGerman: 'Wo ist der Schlüssel für die Haustür?',
        sentenceEnglish: 'Where is the key to the front door?'
      },
      {
        id: 'x2-e2',
        german: 'die Gabel',
        english: 'the fork (Feminine)',
        sentenceGerman: 'Ich esse die Nudeln mit einer Gabel.',
        sentenceEnglish: 'I eat the pasta with a fork.'
      },
      {
        id: 'x2-e3',
        german: 'das Rätsel',
        english: 'the riddle / puzzle (Neuter)',
        sentenceGerman: 'Dieses schwere Rätsel kann ich nicht lösen.',
        sentenceEnglish: 'I cannot solve this difficult riddle.'
      }
    ]
  },
  {
    id: 'x3',
    ending: '-er',
    gender: 'mixed',
    meaning: 'Shared ending. Extremely common; denotes male actors/devices (masculine) or general objects.',
    exclusivity: 'mixed',
    exclusivityText: 'Shared suffix: common in all genders, though highly masculine for agent nouns and tools.',
    exceptionsText: 'Masculine (overwhelmingly for agents): der Lehrer (teacher), der Computer (computer). Feminine (usually relationships or root nouns): die Mutter (mother), die Schwester (sister), die Feier (party). Neuter: das Fenster (window), das Messer (knife), das Zimmer (room).',
    examples: [
      {
        id: 'x3-e1',
        german: 'der Lehrer',
        english: 'the teacher (Masculine)',
        sentenceGerman: 'Der Lehrer erklärt die grammatikalische Regel.',
        sentenceEnglish: 'The teacher explains the grammatical rule.'
      },
      {
        id: 'x3-e2',
        german: 'die Schwester',
        english: 'the sister (Feminine)',
        sentenceGerman: 'Meine Schwester lernt Deutsch an der Schule.',
        sentenceEnglish: 'My sister is learning German at school.'
      },
      {
        id: 'x3-e3',
        german: 'das Fenster',
        english: 'the window (Neuter)',
        sentenceGerman: 'Bitte mach das Fenster im Zimmer auf.',
        sentenceEnglish: 'Please open the window in the room.'
      }
    ]
  },
  {
    id: 'x4',
    ending: '-e',
    gender: 'mixed',
    meaning: 'Shared ending. Mostly Feminine (90%+), but can be weak Masculine (referring to living beings) or Neuter.',
    exclusivity: 'mixed',
    exclusivityText: 'Mostly Feminine, but has standard weak Masculine nouns and rare Neuter exceptions.',
    exceptionsText: 'Feminine (majority): die Lampe (lamp), die Reise (trip). Masculine (weak nouns): der Junge (boy), der Name (name), der Kollege (colleague). Neuter (collective prefix ge- nouns or exceptions): das Auge (eye), das Ende (end), das Gebäude (building).',
    examples: [
      {
        id: 'x4-e1',
        german: 'die Reise',
        english: 'the trip / journey (Feminine)',
        sentenceGerman: 'Die lange Reise nach Berlin war sehr anstrengend.',
        sentenceEnglish: 'The long journey to Berlin was very exhausting.'
      },
      {
        id: 'x4-e2',
        german: 'der Junge',
        english: 'the boy (Masculine)',
        sentenceGerman: 'Der kleine Junge spielt Fußball im Park.',
        sentenceEnglish: 'The little boy plays football in the park.'
      },
      {
        id: 'x4-e3',
        german: 'das Auge',
        english: 'the eye (Neuter)',
        sentenceGerman: 'Ihr linkes Auge ist blau geschminkt.',
        sentenceEnglish: 'Her left eye is made up in blue.'
      }
    ]
  }
];
