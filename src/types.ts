export type Gender = 'masculine' | 'feminine' | 'neutral' | 'plural' | 'mixed';

export interface ExampleWord {
  id: string;
  german: string;   // e.g., "die Zeitung" (or "der Optimismus")
  english: string;  // e.g., "the newspaper"
  sentenceGerman?: string;  // e.g., "Ich lese jeden Morgen die Zeitung."
  sentenceEnglish?: string; // e.g., "I read the newspaper every morning."
}

export interface Flashcard {
  id: string;
  ending: string;      // e.g., "-ung", "-ismus", "-lein"
  gender: Gender;
  meaning: string;     // General meaning/guidelines for the suffix
  examples: ExampleWord[];
  custom?: boolean;
  starred?: boolean;
  exclusivity?: 'exclusive' | 'mostly' | 'mixed';
  exclusivityText?: string;
  exceptionsText?: string;
}
