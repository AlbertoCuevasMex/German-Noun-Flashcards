import { useState, useEffect } from 'react';
import { INITIAL_CARDS } from './initialCards';
import { Flashcard, Gender } from './types';
import { CardItem } from './components/CardItem';
import { QuizSection } from './components/QuizSection';
import { CardCreator } from './components/CardCreator';
import { StatsDashboard } from './components/StatsDashboard';
import { 
  Plus, 
  Search, 
  RotateCcw, 
  Sparkles, 
  Layers, 
  Trophy, 
  Info, 
  X, 
  Star, 
  GraduationCap,
  Filter
} from 'lucide-react';

const LOCAL_STORAGE_KEY = 'german_noun_flashcards_v1';

export default function App() {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGender, setSelectedGender] = useState<Gender | 'all'>('all');
  const [showStarredOnly, setShowStarredOnly] = useState(false);
  const [activeTab, setActiveTab] = useState<'study' | 'quiz' | 'stats'>('study');
  const [showCreator, setShowCreator] = useState(false);
  const [showToast, setShowToast] = useState<string | null>(null);

  // Initialize cards from full-stack backend API
  useEffect(() => {
    let active = true;
    async function fetchCards() {
      try {
        setIsLoading(true);
        const res = await fetch('/api/cards');
        if (res.ok) {
          const data = await res.json();
          if (active) {
            setCards(data);
          }
        } else {
          console.error('Failed to load cards from backend');
          if (active) setCards(INITIAL_CARDS);
        }
      } catch (err) {
        console.error('Error fetching cards from full-stack server:', err);
        if (active) setCards(INITIAL_CARDS);
      } finally {
        if (active) setIsLoading(false);
      }
    }
    fetchCards();
    return () => {
      active = false;
    };
  }, []);

  // Toast Helper
  const triggerToast = (message: string) => {
    setShowToast(message);
    setTimeout(() => setShowToast(null), 3000);
  };

  // Create a new card
  const handleAddCard = async (newCardData: Omit<Flashcard, 'id'>) => {
    const newCard: Flashcard = {
      ...newCardData,
      id: `custom-${Date.now()}`
    };
    
    try {
      const res = await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCard),
      });
      if (res.ok) {
        const savedCard = await res.json();
        setCards(prev => [savedCard, ...prev]);
        triggerToast(`Added ending card "${newCard.ending}" successfully!`);
      } else {
        triggerToast('Failed to save card to backend');
      }
    } catch (err) {
      console.error('Error posting new card:', err);
      triggerToast('Network error saving card to backend');
    }
  };

  // Update an existing card (e.g., edit text, star status, etc.)
  const handleUpdateCard = async (id: string, updatedFields: Partial<Flashcard>) => {
    // Optimistic UI update
    setCards(prev => prev.map(card => {
      if (card.id === id) {
        return { ...card, ...updatedFields };
      }
      return card;
    }));

    try {
      const res = await fetch(`/api/cards/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields),
      });
      if (res.ok) {
        const updatedCard = await res.json();
        // Update state with actual backend response
        setCards(prev => prev.map(card => card.id === id ? updatedCard : card));
        if (updatedFields.starred !== undefined) {
          triggerToast(
            updatedFields.starred 
              ? `Starred ending "${updatedCard.ending}"!` 
              : `Removed bookmark from "${updatedCard.ending}".`
          );
        }
      } else {
        triggerToast('Failed to save updates to server');
      }
    } catch (err) {
      console.error('Error updating card:', err);
      triggerToast('Network error updating card');
    }
  };

  // Delete a card
  const handleDeleteCard = async (id: string) => {
    const cardToDelete = cards.find(c => c.id === id);
    if (!cardToDelete) return;

    if (window.confirm(`Are you sure you want to delete the flashcard for "${cardToDelete.ending}"?`)) {
      try {
        const res = await fetch(`/api/cards/${id}`, { method: 'DELETE' });
        if (res.ok) {
          setCards(prev => prev.filter(card => card.id !== id));
          triggerToast(`Deleted ending card "${cardToDelete.ending}".`);
        } else {
          triggerToast('Failed to delete card from server');
        }
      } catch (err) {
        console.error('Error deleting card:', err);
        triggerToast('Network error deleting card');
      }
    }
  };

  // Reset all cards back to standard default German list
  const handleResetDeck = async () => {
    if (window.confirm('This will restore all default German ending cards and delete any custom ones. Proceed?')) {
      try {
        const res = await fetch('/api/cards/reset', { method: 'POST' });
        if (res.ok) {
          const resetCards = await res.json();
          setCards(resetCards);
          setSearchQuery('');
          setSelectedGender('all');
          setShowStarredOnly(false);
          triggerToast('Restored all standard German endings!');
        } else {
          triggerToast('Failed to reset deck');
        }
      } catch (err) {
        console.error('Error resetting deck:', err);
        triggerToast('Network error resetting deck');
      }
    }
  };

  // Filtered Cards list
  const filteredCards = cards.filter(card => {
    const query = searchQuery.toLowerCase().trim();
    const matchesQuery = 
      card.ending.toLowerCase().includes(query) ||
      card.meaning.toLowerCase().includes(query) ||
      card.examples.some(ex => 
        ex.german.toLowerCase().includes(query) || 
        ex.english.toLowerCase().includes(query)
      );

    const matchesGender = selectedGender === 'all' || card.gender === selectedGender;
    const matchesStarred = !showStarredOnly || card.starred;

    return matchesQuery && matchesGender && matchesStarred;
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col transition-colors duration-300">
      
      {/* Visual Header Banner */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo Brand section */}
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white p-2.5 rounded-2xl shadow-sm flex items-center justify-center">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-display tracking-tight text-slate-900 flex items-center gap-2">
                <span>German Noun Gender Flashcards</span>
                <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider hidden sm:inline-block">
                  A1-C1 Master
                </span>
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">Master German noun definite articles (der, die, das) using suffix patterns.</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-2xl w-full md:w-auto">
            <button
              onClick={() => setActiveTab('study')}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'study' 
                  ? 'bg-white text-slate-950 shadow-xs' 
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Layers className="w-4 h-4 text-indigo-500" />
              <span>Study Deck</span>
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'quiz' 
                  ? 'bg-white text-slate-950 shadow-xs' 
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Practice Quiz</span>
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'stats' 
                  ? 'bg-white text-slate-950 shadow-xs' 
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Info className="w-4 h-4 text-emerald-500" />
              <span>Gender Guide</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Workspace Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* ================= TAB 1: STUDY DECK ================= */}
        {activeTab === 'study' && (
          <div className="space-y-6">
            
            {/* Search & Filter Toolbar */}
            <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-xs space-y-4">
              
              {/* Row 1: Primary search and control actions */}
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search suffixes or examples (e.g. -ung, Zeitung, newspaper)..."
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-700"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setShowCreator(true)}
                    className="flex-1 sm:flex-initial bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create Ending</span>
                  </button>

                  <button
                    onClick={handleResetDeck}
                    title="Restore default cards"
                    className="flex-1 sm:flex-initial bg-slate-100 hover:bg-slate-200/80 text-slate-600 font-semibold px-4 py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Defaults</span>
                  </button>
                </div>
              </div>

              {/* Row 2: Gender Filtering and Bookmark Selectors */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-3 border-t border-slate-100">
                
                {/* Gender Pill Buttons */}
                <div className="flex items-center gap-2 flex-wrap text-xs font-semibold">
                  <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] mr-1 flex items-center gap-1">
                    <Filter className="w-3.5 h-3.5" /> Filters:
                  </span>
                  <button
                    onClick={() => setSelectedGender('all')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      selectedGender === 'all' 
                        ? 'bg-slate-800 text-white' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
                    }`}
                  >
                    All Genders ({cards.length})
                  </button>
                  <button
                    onClick={() => setSelectedGender('masculine')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      selectedGender === 'masculine' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-blue-50 text-blue-800 hover:bg-blue-100/70 border border-blue-200'
                    }`}
                  >
                    Masculine ({cards.filter(c => c.gender === 'masculine').length})
                  </button>
                  <button
                    onClick={() => setSelectedGender('feminine')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      selectedGender === 'feminine' 
                        ? 'bg-pink-600 text-white' 
                        : 'bg-pink-50 text-pink-800 hover:bg-pink-100/70 border border-pink-200'
                    }`}
                  >
                    Feminine ({cards.filter(c => c.gender === 'feminine').length})
                  </button>
                  <button
                    onClick={() => setSelectedGender('neutral')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      selectedGender === 'neutral' 
                        ? 'bg-green-600 text-white' 
                        : 'bg-green-50 text-green-800 hover:bg-green-100/70 border border-green-200'
                    }`}
                  >
                    Neutral ({cards.filter(c => c.gender === 'neutral').length})
                  </button>
                  <button
                    onClick={() => setSelectedGender('plural')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      selectedGender === 'plural' 
                        ? 'bg-yellow-600 text-yellow-950' 
                        : 'bg-yellow-50 text-yellow-800 hover:bg-yellow-100/70 border border-yellow-200'
                    }`}
                  >
                    Plural Only ({cards.filter(c => c.gender === 'plural').length})
                  </button>
                  <button
                    onClick={() => setSelectedGender('mixed')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      selectedGender === 'mixed' 
                        ? 'bg-purple-600 text-white' 
                        : 'bg-purple-50 text-purple-800 hover:bg-purple-100/70 border border-purple-200'
                    }`}
                  >
                    Mixed / Shared ({cards.filter(c => c.gender === 'mixed').length})
                  </button>
                </div>

                {/* Bookmark/Star filter */}
                <button
                  onClick={() => setShowStarredOnly(!showStarredOnly)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                    showStarredOnly 
                      ? 'bg-amber-100 border-amber-300 text-amber-900 shadow-2xs' 
                      : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${showStarredOnly ? 'fill-amber-400 text-amber-500' : 'text-slate-400'}`} />
                  <span>Starred Only ({cards.filter(c => c.starred).length})</span>
                </button>

              </div>

            </div>

            {/* Quick Helper Tip */}
            <div className="flex gap-2.5 items-center bg-indigo-50/50 rounded-2xl px-4 py-3 border border-indigo-100/50 text-xs text-indigo-900 font-medium">
              <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>
                <strong>Tip:</strong> The background color of each card denotes its gender rule: 
                <span className="text-blue-700 font-bold ml-1">Blue for Masculine (der)</span>, 
                <span className="text-pink-700 font-bold ml-1">Pink for Feminine (die)</span>, 
                <span className="text-green-700 font-bold ml-1">Green for Neutral (das)</span>, 
                <span className="text-yellow-700 font-bold ml-1">Yellow for Plural only (die)</span>, and 
                <span className="text-purple-700 font-bold ml-1">Purple for Mixed / Shared (der/die/das)</span>. Click any card to reveal its example word list!
              </span>
            </div>

            {/* Empty State vs Card Grid */}
            {filteredCards.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-100 py-16 text-center max-w-md mx-auto px-6">
                <p className="text-slate-400 text-sm mb-4 font-mono">No matching ending cards found</p>
                <p className="text-xs text-slate-500 leading-relaxed mb-6">
                  Try adjusting your search keywords, resetting the filters, or create a brand new custom flashcard with that suffix ending.
                </p>
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedGender('all');
                      setShowStarredOnly(false);
                    }}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs cursor-pointer"
                  >
                    Clear Filters
                  </button>
                  <button
                    onClick={() => setShowCreator(true)}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs cursor-pointer"
                  >
                    Create Custom Card
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
                {filteredCards.map(card => (
                  <CardItem
                    key={card.id}
                    card={card}
                    onUpdateCard={handleUpdateCard}
                    onDeleteCard={handleDeleteCard}
                  />
                ))}
              </div>
            )}

          </div>
        )}

        {/* ================= TAB 2: INTERACTIVE PRACTICE QUIZ ================= */}
        {activeTab === 'quiz' && (
          <QuizSection cards={cards} />
        )}

        {/* ================= TAB 3: INSIGHTS & GUIDE ================= */}
        {activeTab === 'stats' && (
          <StatsDashboard cards={cards} />
        )}

      </main>

      {/* Floating toast notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white font-semibold text-xs px-4 py-3 rounded-xl shadow-xl z-50 flex items-center gap-2 animate-bounce border border-slate-800">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>{showToast}</span>
        </div>
      )}

      {/* Custom Card Creator Overlay */}
      {showCreator && (
        <CardCreator
          onAddCard={handleAddCard}
          onClose={() => setShowCreator(false)}
        />
      )}

      {/* Footer Branding */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 text-center text-xs text-slate-400">
        <p className="font-display">German Noun Gender Suffix Master</p>
        <p className="mt-1 font-mono text-[10px] opacity-75">
          Designed with pure light-slate themes & 3D fluid translations. Learn efficiently, speak confidently.
        </p>
      </footer>

    </div>
  );
}
