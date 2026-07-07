import React, { useState } from 'react';
import { Gender, Flashcard, ExampleWord } from '../types';
import { X, Plus, Trash2, CheckCircle2 } from 'lucide-react';

interface CardCreatorProps {
  onAddCard: (card: Omit<Flashcard, 'id'>) => void;
  onClose: () => void;
}

export const CardCreator: React.FC<CardCreatorProps> = ({ onAddCard, onClose }) => {
  const [ending, setEnding] = useState('');
  const [gender, setGender] = useState<Gender>('masculine');
  const [meaning, setMeaning] = useState('');
  const [exclusivity, setExclusivity] = useState<'exclusive' | 'mostly' | 'mixed'>('exclusive');
  const [exclusivityText, setExclusivityText] = useState('');
  const [exceptionsText, setExceptionsText] = useState('');
  
  // Need at least 3 examples
  const [examples, setExamples] = useState<Omit<ExampleWord, 'id'>[]>([
    { german: '', english: '', sentenceGerman: '', sentenceEnglish: '' },
    { german: '', english: '', sentenceGerman: '', sentenceEnglish: '' },
    { german: '', english: '', sentenceGerman: '', sentenceEnglish: '' }
  ]);

  const handleExampleChange = (index: number, field: keyof Omit<ExampleWord, 'id'>, value: string) => {
    const updated = [...examples];
    updated[index] = { ...updated[index], [field]: value } as any;
    setExamples(updated);
  };

  const addExampleRow = () => {
    setExamples([...examples, { german: '', english: '', sentenceGerman: '', sentenceEnglish: '' }]);
  };

  const removeExampleRow = (index: number) => {
    if (examples.length <= 3) {
      alert("You must include at least 3 example words for German endings!");
      return;
    }
    setExamples(examples.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!ending.trim()) {
      alert("Please enter a suffix ending (e.g. -ung, -ismus).");
      return;
    }

    // Ensure ending has a hyphen or looks clean
    let cleanEnding = ending.trim();
    if (!cleanEnding.startsWith('-')) {
      cleanEnding = '-' + cleanEnding;
    }

    // Filter valid examples
    const filledExamples = examples.filter(ex => ex.german.trim() !== '' && ex.english.trim() !== '');
    if (filledExamples.length < 3) {
      alert("Please provide at least 3 example words with both German spellings and English translations.");
      return;
    }

    // Format examples with unique temporary IDs
    const finalExamples: ExampleWord[] = filledExamples.map((ex, index) => ({
      id: `custom-e-${Date.now()}-${index}`,
      german: ex.german.trim(),
      english: ex.english.trim(),
      sentenceGerman: ex.sentenceGerman?.trim() || undefined,
      sentenceEnglish: ex.sentenceEnglish?.trim() || undefined
    }));

    onAddCard({
      ending: cleanEnding,
      gender,
      meaning: meaning.trim() || 'Custom gender rule created by user.',
      exclusivity,
      exclusivityText: exclusivityText.trim() || undefined,
      exceptionsText: exceptionsText.trim() || undefined,
      examples: finalExamples,
      custom: true
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h3 className="text-lg font-bold text-slate-800 font-display">Create Custom Ending Card</h3>
            <p className="text-xs text-slate-500 mt-1">Add your own German noun ending rule to the active deck.</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5 text-slate-700">
          
          {/* Ending & Gender */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Suffix Ending</label>
              <input
                type="text"
                required
                value={ending}
                onChange={(e) => setEnding(e.target.value)}
                placeholder="e.g. -schaft, -or"
                className="w-full px-3 py-2.5 text-sm font-semibold border rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Gender Group</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                className="w-full px-3 py-2.5 text-xs font-semibold border rounded-xl bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="masculine">Masculine (der / Blue)</option>
                <option value="feminine">Feminine (die / Pink)</option>
                <option value="neutral">Neutral (das / Green)</option>
                <option value="plural">Plural Only (die / Yellow)</option>
                <option value="mixed">Mixed Ending (der/die/das / Purple)</option>
              </select>
            </div>
          </div>

          {/* Exclusivity and Comment Text */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Exclusivity</label>
              <select
                value={exclusivity}
                onChange={(e) => setExclusivity(e.target.value as any)}
                className="w-full px-3 py-2.5 text-xs font-semibold border rounded-xl bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="exclusive">Exclusively</option>
                <option value="mostly">Mostly</option>
                <option value="mixed">Mixed/Shared</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Rule Comment Text</label>
              <input
                type="text"
                value={exclusivityText}
                onChange={(e) => setExclusivityText(e.target.value)}
                placeholder="e.g. Mostly masculine"
                className="w-full px-3 py-2.5 text-xs border rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
              />
            </div>
          </div>

          {/* Exceptions */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Exceptions (Leave blank if none)</label>
            <input
              type="text"
              value={exceptionsText}
              onChange={(e) => setExceptionsText(e.target.value)}
              placeholder="e.g. Exceptions include: der Reichtum, der Irrtum"
              className="w-full px-3 py-2.5 text-xs border rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
            />
          </div>

          {/* Meaning Description */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Rule / Meaning Note</label>
            <textarea
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              rows={2}
              placeholder="e.g. Refers to abstract structures, systems, and social groupings."
              className="w-full px-3 py-2 text-xs border rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
            />
          </div>

          {/* Word Examples List */}
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b pb-1.5">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                Word Examples (Min. 3 Words)
              </label>
              <button
                type="button"
                onClick={addExampleRow}
                className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              >
                <Plus className="w-3.5 h-3.5" /> Add Example Row
              </button>
            </div>

            <p className="text-[11px] text-slate-400 italic">
              Include definite articles (e.g. "die Freundschaft" instead of "Freundschaft") and add optional contextual sentences.
            </p>

            <div className="space-y-4 max-h-[280px] overflow-y-auto pr-1">
              {examples.map((example, idx) => (
                <div key={idx} className="border border-slate-100 p-3 rounded-xl bg-slate-50/50 space-y-2 relative">
                  
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Example #{idx + 1}</span>
                    {examples.length > 3 && (
                      <button
                        type="button"
                        onClick={() => removeExampleRow(idx)}
                        className="text-slate-400 hover:text-red-500 p-1 rounded-md transition-colors"
                        title="Remove example"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* German word & English word */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <input
                        type="text"
                        value={example.german}
                        onChange={(e) => handleExampleChange(idx, 'german', e.target.value)}
                        placeholder="German Word (e.g. die Übung)"
                        required={idx < 3}
                        className="w-full px-2.5 py-1.5 text-xs border rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        value={example.english}
                        onChange={(e) => handleExampleChange(idx, 'english', e.target.value)}
                        placeholder="English Meaning (e.g. the practice)"
                        required={idx < 3}
                        className="w-full px-2.5 py-1.5 text-xs border rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Optional sentence inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-slate-200/50">
                    <input
                      type="text"
                      value={example.sentenceGerman || ''}
                      onChange={(e) => handleExampleChange(idx, 'sentenceGerman', e.target.value)}
                      placeholder="Optional German example sentence"
                      className="w-full px-2 py-1 text-[11px] border rounded-lg focus:outline-hidden"
                    />
                    <input
                      type="text"
                      value={example.sentenceEnglish || ''}
                      onChange={(e) => handleExampleChange(idx, 'sentenceEnglish', e.target.value)}
                      placeholder="Optional English translation"
                      className="w-full px-2 py-1 text-[11px] border rounded-lg focus:outline-hidden"
                    />
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex gap-3 pt-3 border-t shrink-0">
            <button
              type="submit"
              className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition-colors shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" /> Create Suffix Card
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-semibold text-sm transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
