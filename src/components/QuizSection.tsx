import React, { useState, useEffect } from 'react';
import { Flashcard, Gender, ExampleWord } from '../types';
import { GENDER_COLORS } from './CardItem';
import { Flame, Trophy, RefreshCw, CheckCircle2, AlertCircle, ArrowRight, Star, GraduationCap } from 'lucide-react';

interface QuizSectionProps {
  cards: Flashcard[];
}

type QuizMode = 'ending' | 'word';

export const QuizSection: React.FC<QuizSectionProps> = ({ cards }) => {
  const [onlyStarred, setOnlyStarred] = useState(false);
  const [quizMode, setQuizMode] = useState<QuizMode>('ending');
  
  // Game state
  const [currentCard, setCurrentCard] = useState<Flashcard | null>(null);
  const [currentExample, setCurrentExample] = useState<ExampleWord | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<Gender | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  // Scoring
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  // Filter cards based on star toggle
  const availableCards = onlyStarred ? cards.filter(c => c.starred) : cards;

  // Generate a new question
  const nextQuestion = () => {
    if (availableCards.length === 0) {
      setCurrentCard(null);
      setCurrentExample(null);
      return;
    }

    // Select random card
    const randomCard = availableCards[Math.floor(Math.random() * availableCards.length)];
    setCurrentCard(randomCard);
    setSelectedAnswer(null);
    setIsAnswered(false);

    if (quizMode === 'word' && randomCard.examples.length > 0) {
      // Select random example word from that card
      const randomEx = randomCard.examples[Math.floor(Math.random() * randomCard.examples.length)];
      setCurrentExample(randomEx);
    } else {
      setCurrentExample(null);
    }
  };

  // Trigger next question when cards list, mode, or star filter changes
  useEffect(() => {
    nextQuestion();
  }, [onlyStarred, quizMode, cards.length]);

  const handleAnswerSubmit = (gender: Gender) => {
    if (isAnswered || !currentCard) return;

    setSelectedAnswer(gender);
    const correctGender = currentCard.gender;
    const userIsCorrect = gender === correctGender;

    setIsCorrect(userIsCorrect);
    setIsAnswered(true);

    // Update scoring
    setScore(prev => ({
      correct: prev.correct + (userIsCorrect ? 1 : 0),
      total: prev.total + 1
    }));

    if (userIsCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) {
        setBestStreak(newStreak);
      }
    } else {
      setStreak(0);
    }
  };

  const handleResetStats = () => {
    setScore({ correct: 0, total: 0 });
    setStreak(0);
    setBestStreak(0);
    nextQuestion();
  };

  if (availableCards.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 text-center max-w-xl mx-auto shadow-sm border border-slate-100 flex flex-col items-center">
        <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center text-amber-500 mb-4">
          <Star className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-800 mb-2">No Bookmarked Cards</h3>
        <p className="text-sm text-slate-500 max-w-md mb-6 leading-relaxed">
          You have checked the "Starred / Bookmarked Only" option, but haven't starred any endings yet. 
          Go back to standard Study mode, click the star icon on any card, and start practicing!
        </p>
        <button
          onClick={() => setOnlyStarred(false)}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl text-sm transition-colors shadow-xs cursor-pointer"
        >
          Study All Cards
        </button>
      </div>
    );
  }

  // Define clean variables for current state
  const targetEnding = currentCard?.ending || '';
  const targetGender = currentCard?.gender;
  
  // Strip out article from word for quiz if mode is 'word'
  // e.g., "die Zeitung" -> "Zeitung"
  let cleanGermanWord = '';
  if (currentExample) {
    const parts = currentExample.german.split(' ');
    cleanGermanWord = parts.length > 1 ? parts.slice(1).join(' ') : currentExample.german;
  }

  return (
    <div className="max-w-3xl mx-auto px-4">
      {/* Quiz Control Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        
        {/* Toggle Switches */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">Practice Config</span>
          
          {/* Mode Switcher */}
          <div className="flex gap-1 bg-slate-100 p-1 rounded-xl mb-3">
            <button
              onClick={() => setQuizMode('ending')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${quizMode === 'ending' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Suffix Match
            </button>
            <button
              onClick={() => setQuizMode('word')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${quizMode === 'word' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Word Builder
            </button>
          </div>

          {/* Star Filter */}
          <label className="flex items-center gap-2.5 cursor-pointer text-xs font-medium text-slate-600">
            <input
              type="checkbox"
              checked={onlyStarred}
              onChange={(e) => setOnlyStarred(e.target.checked)}
              className="rounded-sm border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
            />
            <span className="flex items-center gap-1">
              Starred Cards Only <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            </span>
          </label>
        </div>

        {/* Score Board */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex justify-between items-center">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Accuracy</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-slate-800 font-display">
                {score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0}%
              </span>
              <span className="text-xs text-slate-500">
                ({score.correct}/{score.total})
              </span>
            </div>
          </div>
          
          <button
            onClick={handleResetStats}
            title="Reset Scoreboard"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Streak Tracker */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block font-sans">Active Streak</span>
            <div className="flex items-center gap-2">
              <Flame className={`w-6 h-6 ${streak > 0 ? 'text-amber-500 fill-amber-500 animate-pulse' : 'text-slate-300'}`} />
              <span className="text-2xl font-bold text-slate-800 font-display">{streak}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Best Streak</span>
            <div className="flex items-center gap-1 justify-end text-slate-600 font-semibold text-sm font-display">
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span>{bestStreak}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Main Practice Stage */}
      {currentCard && (
        <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm flex flex-col justify-between min-h-[400px]">
          
          {/* Question Side */}
          <div className="text-center flex-1 flex flex-col justify-center items-center py-6">
            
            {quizMode === 'ending' ? (
              <>
                <span className="text-xs font-semibold text-indigo-600 tracking-wider uppercase mb-3 bg-indigo-50 px-3 py-1 rounded-full">
                  Guess the correct gender
                </span>
                <h3 className="text-6xl font-bold font-display text-slate-800 mb-4 tracking-tight">
                  {targetEnding}
                </h3>
                <p className="text-sm text-slate-500 max-w-md leading-relaxed">
                  Which gender class does German nouns with this suffix ending primarily belong to?
                </p>
              </>
            ) : (
              <>
                <span className="text-xs font-semibold text-emerald-600 tracking-wider uppercase mb-3 bg-emerald-50 px-3 py-1 rounded-full">
                  Fill in the Definite Article
                </span>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-slate-300 font-display text-4xl">___</span>
                  <h3 className="text-5xl font-bold font-display text-slate-800 tracking-tight">
                    {cleanGermanWord}
                  </h3>
                </div>
                <p className="text-sm text-slate-500 font-medium italic mb-2">
                  Meaning: "{currentExample?.english}"
                </p>
                <p className="text-xs text-slate-400 font-mono">
                  Clue: Ends with the suffix <span className="font-bold">{targetEnding}</span>
                </p>
              </>
            )}

          </div>

          {/* Answer Controls */}
          <div className="space-y-6">
            
            {/* Action Buttons */}
            {!isAnswered ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                
                {/* Masculine Button */}
                <button
                  onClick={() => handleAnswerSubmit('masculine')}
                  className="bg-blue-50 border-2 border-blue-200 text-blue-900 font-bold px-4 py-3.5 rounded-2xl hover:bg-blue-100/70 hover:border-blue-300 transition-all active:scale-98 text-center cursor-pointer flex flex-col items-center justify-center gap-1"
                >
                  <span className="text-xs font-medium tracking-wide uppercase opacity-75">der</span>
                  <span className="text-sm">Masculine</span>
                </button>

                {/* Feminine Button */}
                <button
                  onClick={() => handleAnswerSubmit('feminine')}
                  className="bg-pink-50 border-2 border-pink-200 text-pink-900 font-bold px-4 py-3.5 rounded-2xl hover:bg-pink-100/70 hover:border-pink-300 transition-all active:scale-98 text-center cursor-pointer flex flex-col items-center justify-center gap-1"
                >
                  <span className="text-xs font-medium tracking-wide uppercase opacity-75">die</span>
                  <span className="text-sm">Feminine</span>
                </button>

                {/* Neutral Button */}
                <button
                  onClick={() => handleAnswerSubmit('neutral')}
                  className="bg-green-50 border-2 border-green-200 text-green-900 font-bold px-4 py-3.5 rounded-2xl hover:bg-green-100/70 hover:border-green-300 transition-all active:scale-98 text-center cursor-pointer flex flex-col items-center justify-center gap-1"
                >
                  <span className="text-xs font-medium tracking-wide uppercase opacity-75">das</span>
                  <span className="text-sm">Neutral</span>
                </button>

                {/* Plural Button */}
                <button
                  onClick={() => handleAnswerSubmit('plural')}
                  className="bg-yellow-50 border-2 border-yellow-200 text-yellow-900 font-bold px-4 py-3.5 rounded-2xl hover:bg-yellow-100/70 hover:border-yellow-300 transition-all active:scale-98 text-center cursor-pointer flex flex-col items-center justify-center gap-1"
                >
                  <span className="text-xs font-medium tracking-wide uppercase opacity-75">die</span>
                  <span className="text-sm">Plural Only</span>
                </button>

              </div>
            ) : (
              /* feedback state */
              <div className={`p-5 rounded-2xl border flex flex-col md:flex-row gap-4 items-start md:items-center justify-between ${
                isCorrect 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}>
                
                <div className="flex gap-3 items-start md:items-center">
                  {isCorrect ? (
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5 md:mt-0" />
                  ) : (
                    <AlertCircle className="w-8 h-8 text-rose-600 shrink-0 mt-0.5 md:mt-0" />
                  )}
                  <div>
                    <h4 className="font-bold text-base">
                      {isCorrect ? 'Stark! Correct Answer.' : 'Incorrect Guess.'}
                    </h4>
                    <p className="text-xs opacity-90 mt-1 leading-relaxed">
                      {quizMode === 'ending' ? (
                        <>
                          The ending <span className="font-bold">{targetEnding}</span> is{' '}
                          <span className="font-bold capitalize">{targetGender}</span> ({targetGender === 'masculine' ? 'der' : targetGender === 'neutral' ? 'das' : 'die'}).
                        </>
                      ) : (
                        <>
                          It is <span className="font-bold">{currentExample?.german}</span> ({targetGender === 'masculine' ? 'der' : targetGender === 'neutral' ? 'das' : 'die'} word).
                        </>
                      )}
                    </p>
                    
                    {/* Meaning clue */}
                    <p className="text-xs opacity-75 italic mt-1.5">
                      Rule: {currentCard.meaning}
                    </p>
                  </div>
                </div>

                <button
                  onClick={nextQuestion}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-sm hover:opacity-95 transition-all w-full md:w-auto justify-center cursor-pointer text-white ${
                    isCorrect ? 'bg-emerald-600' : 'bg-rose-600'
                  }`}
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>
            )}

            {/* Quick reference list of examples under quiz once answered */}
            {isAnswered && (
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5 block flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5 text-slate-500" /> Learn Suffix Examples
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {currentCard.examples.map(ex => (
                    <div key={ex.id} className="bg-white p-2.5 rounded-xl border border-slate-100 flex flex-col text-center">
                      <span className="font-bold text-slate-800 text-sm">{ex.german}</span>
                      <span className="text-xs text-slate-500 italic mt-0.5">{ex.english}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
};
