import React, { useState } from 'react';
import { Flashcard, Gender, ExampleWord } from '../types';
import { Edit2, Check, X, RotateCw, Trash2, Star, Plus, Volume2 } from 'lucide-react';

interface CardItemProps {
  card: Flashcard;
  onUpdateCard: (id: string, updatedCard: Partial<Flashcard>) => void;
  onDeleteCard: (id: string) => void;
}

export const GENDER_COLORS = {
  masculine: {
    bg: 'bg-blue-50/90 hover:bg-blue-100/90',
    border: 'border-blue-300',
    accentBorder: 'border-blue-500',
    text: 'text-blue-900',
    titleText: 'text-blue-800',
    badge: 'bg-blue-200 text-blue-900',
    article: 'der',
    genderLabel: 'Masculine (der)',
    ring: 'focus:ring-blue-400 focus:border-blue-500',
    examplesHeader: 'text-blue-700',
    gradient: 'from-blue-50 to-blue-100/40',
  },
  feminine: {
    bg: 'bg-pink-50/90 hover:bg-pink-100/90',
    border: 'border-pink-300',
    accentBorder: 'border-pink-500',
    text: 'text-pink-900',
    titleText: 'text-pink-800',
    badge: 'bg-pink-200 text-pink-900',
    article: 'die',
    genderLabel: 'Feminine (die)',
    ring: 'focus:ring-pink-400 focus:border-pink-500',
    examplesHeader: 'text-pink-700',
    gradient: 'from-pink-50 to-pink-100/40',
  },
  neutral: {
    bg: 'bg-green-50/90 hover:bg-green-100/90',
    border: 'border-green-300',
    accentBorder: 'border-green-500',
    text: 'text-green-900',
    titleText: 'text-green-800',
    badge: 'bg-green-200 text-green-900',
    article: 'das',
    genderLabel: 'Neutral (das)',
    ring: 'focus:ring-green-400 focus:border-green-500',
    examplesHeader: 'text-green-700',
    gradient: 'from-green-50 to-green-100/40',
  },
  plural: {
    bg: 'bg-yellow-50/95 hover:bg-yellow-100/95',
    border: 'border-yellow-300',
    accentBorder: 'border-yellow-500',
    text: 'text-yellow-900',
    titleText: 'text-yellow-800',
    badge: 'bg-yellow-200 text-yellow-900',
    article: 'die (Plural)',
    genderLabel: 'Plural (die)',
    ring: 'focus:ring-yellow-400 focus:border-yellow-500',
    examplesHeader: 'text-yellow-700',
    gradient: 'from-yellow-50 to-yellow-100/40',
  },
  mixed: {
    bg: 'bg-purple-50/95 hover:bg-purple-100/95',
    border: 'border-purple-300',
    accentBorder: 'border-purple-500',
    text: 'text-purple-900',
    titleText: 'text-purple-800',
    badge: 'bg-purple-200 text-purple-900',
    article: 'der/die/das',
    genderLabel: 'Mixed Ending (der/die/das)',
    ring: 'focus:ring-purple-400 focus:border-purple-500',
    examplesHeader: 'text-purple-700',
    gradient: 'from-purple-50 to-purple-100/40',
  }
};

export const CardItem: React.FC<CardItemProps> = ({ card, onUpdateCard, onDeleteCard }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);

  // Edit fields state
  const [editedEnding, setEditedEnding] = useState(card.ending);
  const [editedGender, setEditedGender] = useState<Gender>(card.gender);
  const [editedMeaning, setEditedMeaning] = useState(card.meaning);
  const [editedExclusivity, setEditedExclusivity] = useState<'exclusive' | 'mostly' | 'mixed'>(card.exclusivity || 'exclusive');
  const [editedExclusivityText, setEditedExclusivityText] = useState(card.exclusivityText || '');
  const [editedExceptionsText, setEditedExceptionsText] = useState(card.exceptionsText || '');
  const [editedExamples, setEditedExamples] = useState<ExampleWord[]>(
    card.examples.length >= 3 
      ? card.examples 
      : [...card.examples, ...Array(Math.max(0, 3 - card.examples.length)).map((_, i) => ({ id: `new-e-${Date.now()}-${i}`, german: '', english: '' }))]
  );

  const colors = GENDER_COLORS[card.gender];

  // Text-To-Speech (Pronunciation Engine)
  const speakGerman = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) {
      alert("Pronunciation audio is not supported in this browser configuration.");
      return;
    }
    
    try {
      window.speechSynthesis.cancel();
      // Speak the pure word (remove leading 'der/die/das' for cleaner word pronunciation, but wait, keeping it can be good. Let's speak it as written!)
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.8; // Slightly slower for language learners

      utterance.onstart = () => setPlayingId(id);
      utterance.onend = () => setPlayingId(null);
      utterance.onerror = () => setPlayingId(null);

      // Attempt to find German voice
      const voices = window.speechSynthesis.getVoices();
      const deVoice = voices.find(v => v.lang.startsWith('de-DE') || v.lang === 'de_DE');
      if (deVoice) {
        utterance.voice = deVoice;
      }

      window.speechSynthesis.speak(utterance);

      // Backup reset state after 2 seconds to ensure button doesn't get stuck
      setTimeout(() => {
        setPlayingId(prev => prev === id ? null : prev);
      }, 2000);
    } catch (err) {
      console.error('Text-to-speech playback error:', err);
      setPlayingId(null);
    }
  };

  const handleFlip = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('.interactive-btn')) return;
    
    setIsFlipped(!isFlipped);
  };

  const startEdit = () => {
    setEditedEnding(card.ending);
    setEditedGender(card.gender);
    setEditedMeaning(card.meaning);
    setEditedExclusivity(card.exclusivity || 'exclusive');
    setEditedExclusivityText(card.exclusivityText || '');
    setEditedExceptionsText(card.exceptionsText || '');
    setEditedExamples(
      card.examples.map(ex => ({ ...ex }))
    );
    setIsEditing(true);
  };

  const handleExampleChange = (index: number, field: keyof ExampleWord, value: string) => {
    const updated = [...editedExamples];
    updated[index] = { ...updated[index], [field]: value };
    setEditedExamples(updated);
  };

  const addExampleRow = () => {
    setEditedExamples([...editedExamples, { id: `ex-added-${Date.now()}`, german: '', english: '' }]);
  };

  const removeExampleRow = (index: number) => {
    if (editedExamples.length <= 3) {
      alert("Flashcards must have at least 3 examples of words with those endings!");
      return;
    }
    setEditedExamples(editedExamples.filter((_, idx) => idx !== index));
  };

  const saveEdit = () => {
    if (!editedEnding.trim()) {
      alert("Ending cannot be empty!");
      return;
    }

    const validExamples = editedExamples.filter(ex => ex.german.trim() !== '' || ex.english.trim() !== '');
    if (validExamples.length < 3) {
      alert("Please provide at least 3 examples with German words and English translations.");
      return;
    }

    onUpdateCard(card.id, {
      ending: editedEnding.trim(),
      gender: editedGender,
      meaning: editedMeaning.trim(),
      exclusivity: editedExclusivity,
      exclusivityText: editedExclusivityText.trim(),
      exceptionsText: editedExceptionsText.trim() || 'None',
      examples: validExamples
    });
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setIsEditing(false);
  };

  return (
    <div id={`card-${card.id}`} className="w-full max-w-sm h-[480px] perspective-1000 select-none">
      <div 
        onClick={isEditing ? undefined : handleFlip}
        className={`relative w-full h-full duration-500 preserve-3d cursor-pointer ${isFlipped && !isEditing ? 'rotate-y-180' : ''}`}
      >
        
        {/* ================= CARD FRONT ================= */}
        <div 
          className={`absolute w-full h-full backface-hidden rounded-2xl border-2 p-6 flex flex-col justify-between shadow-md transition-all duration-300 ${
            isEditing ? 'opacity-0 pointer-events-none' : GENDER_COLORS[card.gender].bg
          } ${GENDER_COLORS[card.gender].border}`}
        >
          {/* Header Row */}
          <div className="flex justify-between items-center w-full">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider ${colors.badge}`}>
              {colors.genderLabel}
            </span>
            <div className="flex gap-2.5">
              <button 
                type="button"
                onClick={() => onUpdateCard(card.id, { starred: !card.starred })}
                className="interactive-btn p-1.5 rounded-full hover:bg-black/5 transition-colors"
                title={card.starred ? "Remove from Starred" : "Add to Starred"}
              >
                <Star className={`w-5 h-5 transition-transform duration-200 active:scale-125 ${card.starred ? 'fill-amber-400 text-amber-500' : 'text-gray-400'}`} />
              </button>
              <button 
                type="button"
                onClick={startEdit}
                className="interactive-btn p-1.5 rounded-full hover:bg-black/5 text-gray-500 hover:text-gray-800 transition-colors"
                title="Edit Flashcard"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Suffix Exclusivity Comment / Rule on Top */}
          <div className="mt-2 bg-white/70 backdrop-blur-xs rounded-xl p-2 border border-black/5 text-[10px] leading-tight select-text text-slate-700 text-left shrink-0">
            <div className="flex items-start gap-1">
              <span className="font-bold text-slate-900 shrink-0">Rule:</span>
              <span>{card.exclusivityText || (card.gender === 'mixed' ? 'Shared ending' : 'Exclusively ' + card.gender)}</span>
            </div>
            {card.exceptionsText && card.exceptionsText !== 'None' && (
              <div className="mt-1 pt-1 border-t border-black/5 flex flex-col gap-0.5">
                <span className="font-bold text-red-700/85 text-[9px] uppercase tracking-wider">Exceptions:</span>
                <span className="text-slate-600 font-medium text-[9.5px] leading-relaxed">{card.exceptionsText}</span>
              </div>
            )}
            {(!card.exceptionsText || card.exceptionsText === 'None') && (
              <div className="mt-1 text-[9px] text-emerald-700 font-bold flex items-center gap-1">
                <span>✓ 100% Exclusively {card.gender === 'plural' ? 'Plural' : card.gender === 'masculine' ? 'der' : card.gender === 'feminine' ? 'die' : card.gender === 'neutral' ? 'das' : 'Exclusive'}</span>
              </div>
            )}
          </div>

          {/* Suffix/Ending Display */}
          <div className="flex-1 flex flex-col justify-center items-center py-2">
            <h2 className="text-6xl font-bold font-display tracking-tight text-slate-800 drop-shadow-sm mb-1.5 select-text">
              {card.ending}
            </h2>
            <span className="text-xs font-bold px-2 py-0.5 bg-black/5 rounded-md text-slate-600 font-mono select-text">
              {card.gender === 'masculine' ? 'Männlich (der)' : card.gender === 'feminine' ? 'Weiblich (die)' : card.gender === 'neutral' ? 'Sächlich (das)' : card.gender === 'plural' ? 'Mehrzahl (die)' : 'Gemeinsam / Gemischt'}
            </span>
            <p className="mt-3.5 text-xs font-medium text-slate-500 text-center max-w-[90%] leading-relaxed select-text">
              {card.meaning}
            </p>
          </div>

          {/* Footer Interactive Row */}
          <div className="flex justify-between items-center pt-2 border-t border-black/5 text-xs text-slate-400">
            <span>Click card to reveal examples & audio</span>
            <div className="flex items-center gap-1.5 font-medium text-slate-500 interactive-btn hover:text-slate-700">
              <RotateCw className="w-3.5 h-3.5" />
              <span>Flip</span>
            </div>
          </div>
        </div>

        {/* ================= CARD BACK ================= */}
        <div 
          className={`absolute w-full h-full backface-hidden rotate-y-180 rounded-2xl border-2 p-5 flex flex-col justify-between shadow-md transition-all duration-300 overflow-hidden ${
            isEditing ? 'opacity-0 pointer-events-none' : GENDER_COLORS[card.gender].bg
          } ${GENDER_COLORS[card.gender].border}`}
        >
          {/* Header Row */}
          <div className="flex justify-between items-center w-full">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider ${colors.badge}`}>
              Examples for {card.ending}
            </span>
            <div className="flex gap-2">
              <button 
                type="button"
                onClick={startEdit}
                className="interactive-btn p-1.5 rounded-full hover:bg-black/5 text-gray-500 hover:text-gray-800 transition-colors"
                title="Edit Flashcard"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button 
                type="button"
                onClick={() => onDeleteCard(card.id)}
                className="interactive-btn p-1.5 rounded-full hover:bg-red-50 text-red-500 hover:text-red-700 transition-colors"
                title="Delete Flashcard"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Examples Display */}
          <div className="flex-1 flex flex-col justify-center py-3 space-y-2.5 overflow-y-auto pr-0.5 my-1 custom-scrollbar">
            <h4 className={`text-[10px] font-bold uppercase tracking-wider ${colors.examplesHeader}`}>
              At least 3 word examples with Pronunciation & Sentences:
            </h4>
            <div className="space-y-2 select-text">
              {card.examples.map((example) => (
                <div key={example.id} className="bg-white/80 px-3 py-2.5 rounded-xl shadow-xs border border-black/5 flex flex-col gap-1 text-left">
                  
                  {/* Top line: German word, audio playback button, and translation */}
                  <div className="flex justify-between items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-800 text-sm">
                        {example.german}
                      </span>
                      
                      {/* Audio Button */}
                      <button
                        type="button"
                        onClick={() => speakGerman(example.id, example.german)}
                        className={`interactive-btn p-1 rounded-lg hover:bg-slate-100 transition-all flex items-center justify-center ${
                          playingId === example.id ? 'bg-indigo-100 text-indigo-700 ring-2 ring-indigo-300 animate-pulse' : 'text-slate-400 hover:text-slate-700'
                        }`}
                        title="Listen to pronunciation"
                      >
                        <Volume2 className={`w-3.5 h-3.5 ${playingId === example.id ? 'scale-110' : ''}`} />
                      </button>
                    </div>

                    <span className="text-xs font-medium text-slate-500 italic">
                      {example.english}
                    </span>
                  </div>

                  {/* Complete contextual sentences */}
                  {example.sentenceGerman && (
                    <div className="mt-1 pl-2 border-l-2 border-indigo-400 bg-slate-50/50 py-1 px-1.5 rounded-r-lg">
                      <p className="text-[11px] text-slate-800 font-medium leading-normal">
                        {example.sentenceGerman}
                      </p>
                      {example.sentenceEnglish && (
                        <p className="text-[10px] text-slate-500 italic leading-snug">
                          {example.sentenceEnglish}
                        </p>
                      )}
                    </div>
                  )}

                </div>
              ))}
            </div>
            
            <p className="text-[10px] text-slate-500 italic text-center mt-1 leading-snug">
              {card.meaning}
            </p>
          </div>

          {/* Footer Row */}
          <div className="flex justify-between items-center pt-2 border-t border-black/5 text-xs text-slate-400">
            <span>Click card to reveal suffix</span>
            <div className="flex items-center gap-1.5 font-medium text-slate-500 interactive-btn hover:text-slate-700">
              <RotateCw className="w-3.5 h-3.5" />
              <span>Flip</span>
            </div>
          </div>
        </div>

        {/* ================= CARD EDITING VIEW ================= */}
        {isEditing && (
          <div 
            className={`absolute w-full h-full rounded-2xl border-2 p-5 flex flex-col justify-between shadow-xl bg-white ${GENDER_COLORS[editedGender].border} overflow-y-auto`}
          >
            {/* Editing Header */}
            <div className="flex justify-between items-center border-b pb-2 mb-3 shrink-0">
              <h3 className="text-sm font-bold text-slate-700">Edit Flashcard</h3>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={saveEdit}
                  className="p-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors shadow-sm"
                  title="Save changes"
                >
                  <Check className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors"
                  title="Cancel editing"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Editing Form */}
            <div className="flex-1 space-y-3.5 pr-1 text-slate-700 text-xs custom-scrollbar">
              
              {/* Suffix Input & Gender selector */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Ending / Suffix</label>
                  <input
                    type="text"
                    value={editedEnding}
                    onChange={(e) => setEditedEnding(e.target.value)}
                    className="w-full px-2 py-1.5 text-sm font-semibold border rounded-lg focus:outline-hidden focus:ring-2 focus:ring-slate-400"
                    placeholder="-ung"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Noun Gender</label>
                  <select
                    value={editedGender}
                    onChange={(e) => setEditedGender(e.target.value as Gender)}
                    className="w-full px-2 py-1.5 text-xs font-medium border rounded-lg bg-white focus:outline-hidden focus:ring-2 focus:ring-slate-400"
                  >
                    <option value="masculine">Masculine (der / Blue)</option>
                    <option value="feminine">Feminine (die / Pink)</option>
                    <option value="neutral">Neutral (das / Green)</option>
                    <option value="plural">Plural (die / Yellow)</option>
                    <option value="mixed">Mixed Ending (der/die/das / Purple)</option>
                  </select>
                </div>
              </div>

              {/* Suffix Exclusivity Rule inputs */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Exclusivity</label>
                  <select
                    value={editedExclusivity}
                    onChange={(e) => setEditedExclusivity(e.target.value as any)}
                    className="w-full px-2 py-1.5 text-xs font-medium border rounded-lg bg-white focus:outline-hidden focus:ring-2 focus:ring-slate-400"
                  >
                    <option value="exclusive">Exclusively</option>
                    <option value="mostly">Mostly</option>
                    <option value="mixed">Mixed/Shared</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Rule Comment Text</label>
                  <input
                    type="text"
                    value={editedExclusivityText}
                    onChange={(e) => setEditedExclusivityText(e.target.value)}
                    className="w-full px-2 py-1.5 text-xs border rounded-lg focus:outline-hidden focus:ring-2 focus:ring-slate-400"
                    placeholder="e.g. Exclusively feminine"
                  />
                </div>
              </div>

              {/* Suffix Exceptions */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Exceptions & Examples</label>
                <input
                  type="text"
                  value={editedExceptionsText}
                  onChange={(e) => setEditedExceptionsText(e.target.value)}
                  className="w-full px-2 py-1.5 text-xs border rounded-lg focus:outline-hidden focus:ring-2 focus:ring-slate-400"
                  placeholder="e.g. None or Exceptions: der Reichtum, der Irrtum"
                />
              </div>

              {/* Suffix Meaning / Rule */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Rule / Meaning Description</label>
                <textarea
                  value={editedMeaning}
                  onChange={(e) => setEditedMeaning(e.target.value)}
                  rows={2}
                  className="w-full px-2.5 py-1.5 text-xs border rounded-lg focus:outline-hidden focus:ring-2 focus:ring-slate-400 resize-none"
                  placeholder="e.g. Action words turned into abstract nouns, always feminine."
                />
              </div>

              {/* Examples List */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    Examples (Min. 3 Words)
                  </label>
                  <button
                    type="button"
                    onClick={addExampleRow}
                    className="flex items-center gap-0.5 text-[10px] font-bold text-indigo-600 hover:text-indigo-800"
                  >
                    <Plus className="w-3 h-3" /> Add Word
                  </button>
                </div>

                <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-0.5">
                  {editedExamples.map((example, idx) => (
                    <div key={example.id} className="border border-slate-100 p-2 rounded-xl bg-slate-50/50 space-y-1.5 relative">
                      
                      <div className="flex justify-between items-center gap-1.5">
                        <span className="text-[9px] font-bold text-slate-400 uppercase">Word #{idx + 1}</span>
                        {editedExamples.length > 3 && (
                          <button
                            type="button"
                            onClick={() => removeExampleRow(idx)}
                            className="text-red-400 hover:text-red-600 p-0.5 rounded-md hover:bg-red-50"
                            title="Remove word"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {/* Word & Translation */}
                      <div className="grid grid-cols-2 gap-1.5">
                        <input
                          type="text"
                          value={example.german}
                          onChange={(e) => handleExampleChange(idx, 'german', e.target.value)}
                          placeholder="German: e.g., die Zeitung"
                          className="w-full px-2 py-1 text-xs border rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-400"
                        />
                        <input
                          type="text"
                          value={example.english}
                          onChange={(e) => handleExampleChange(idx, 'english', e.target.value)}
                          placeholder="English: e.g., the newspaper"
                          className="w-full px-2 py-1 text-xs border rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-400"
                        />
                      </div>

                      {/* Optional Sentences */}
                      <div className="space-y-1">
                        <input
                          type="text"
                          value={example.sentenceGerman || ''}
                          onChange={(e) => handleExampleChange(idx, 'sentenceGerman', e.target.value)}
                          placeholder="Example sentence (German)"
                          className="w-full px-2 py-1 text-[10px] border rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-400"
                        />
                        <input
                          type="text"
                          value={example.sentenceEnglish || ''}
                          onChange={(e) => handleExampleChange(idx, 'sentenceEnglish', e.target.value)}
                          placeholder="Example sentence (English)"
                          className="w-full px-2 py-1 text-[10px] border rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-400"
                        />
                      </div>

                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Editing Footer Controls */}
            <div className="flex gap-2 pt-2 border-t mt-2 shrink-0">
              <button
                type="button"
                onClick={saveEdit}
                className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-xs transition-colors shadow-xs"
              >
                Save Flashcard
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs transition-colors"
              >
                Cancel
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
