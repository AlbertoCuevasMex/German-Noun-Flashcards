import React from 'react';
import { Flashcard } from '../types';
import { BookOpen, HelpCircle, LayoutGrid, CheckCircle } from 'lucide-react';

interface StatsDashboardProps {
  cards: Flashcard[];
}

export const StatsDashboard: React.FC<StatsDashboardProps> = ({ cards }) => {
  const total = cards.length;
  
  const counts = cards.reduce((acc, card) => {
    acc[card.gender] = (acc[card.gender] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const mascCount = counts.masculine || 0;
  const femCount = counts.feminine || 0;
  const neutCount = counts.neutral || 0;
  const plurCount = counts.plural || 0;
  const mixedCount = counts.mixed || 0;

  const pct = (val: number) => {
    if (total === 0) return 0;
    return Math.round((val / total) * 100);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      {/* Visual Analytics Grid */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-xs">
        <h3 className="text-base font-bold text-slate-800 font-display mb-6 flex items-center gap-2">
          <LayoutGrid className="w-5 h-5 text-indigo-500" />
          <span>Active Suffix Deck Breakdown</span>
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          
          {/* Masculine Stat */}
          <div className="bg-blue-50/60 p-4 rounded-2xl border border-blue-100 flex flex-col justify-between">
            <span className="text-xs font-semibold text-blue-800">Masculine (-ismus, etc.)</span>
            <div className="flex items-baseline gap-1.5 mt-3">
              <span className="text-3xl font-bold font-display text-blue-900">{mascCount}</span>
              <span className="text-xs text-blue-600 font-medium">cards</span>
            </div>
            <div className="w-full bg-blue-100 h-2 rounded-full mt-3 overflow-hidden">
              <div className="bg-blue-500 h-full rounded-full" style={{ width: `${pct(mascCount)}%` }} />
            </div>
            <span className="text-[10px] text-blue-500 font-semibold mt-1.5">{pct(mascCount)}% of deck</span>
          </div>

          {/* Feminine Stat */}
          <div className="bg-pink-50/60 p-4 rounded-2xl border border-pink-100 flex flex-col justify-between">
            <span className="text-xs font-semibold text-pink-800">Feminine (-ung, etc.)</span>
            <div className="flex items-baseline gap-1.5 mt-3">
              <span className="text-3xl font-bold font-display text-pink-900">{femCount}</span>
              <span className="text-xs text-pink-600 font-medium">cards</span>
            </div>
            <div className="w-full bg-pink-100 h-2 rounded-full mt-3 overflow-hidden">
              <div className="bg-pink-500 h-full rounded-full" style={{ width: `${pct(femCount)}%` }} />
            </div>
            <span className="text-[10px] text-pink-500 font-semibold mt-1.5">{pct(femCount)}% of deck</span>
          </div>

          {/* Neuter Stat */}
          <div className="bg-green-50/60 p-4 rounded-2xl border border-green-100 flex flex-col justify-between">
            <span className="text-xs font-semibold text-green-800">Neutral (-chen, etc.)</span>
            <div className="flex items-baseline gap-1.5 mt-3">
              <span className="text-3xl font-bold font-display text-green-900">{neutCount}</span>
              <span className="text-xs text-green-600 font-medium">cards</span>
            </div>
            <div className="w-full bg-green-100 h-2 rounded-full mt-3 overflow-hidden">
              <div className="bg-green-500 h-full rounded-full" style={{ width: `${pct(neutCount)}%` }} />
            </div>
            <span className="text-[10px] text-green-500 font-semibold mt-1.5">{pct(neutCount)}% of deck</span>
          </div>

          {/* Plural Stat */}
          <div className="bg-yellow-50/60 p-4 rounded-2xl border border-yellow-100 flex flex-col justify-between">
            <span className="text-xs font-semibold text-yellow-800">Plural Only (-leute)</span>
            <div className="flex items-baseline gap-1.5 mt-3">
              <span className="text-3xl font-bold font-display text-yellow-900">{plurCount}</span>
              <span className="text-xs text-yellow-600 font-medium">cards</span>
            </div>
            <div className="w-full bg-yellow-100 h-2 rounded-full mt-3 overflow-hidden">
              <div className="bg-yellow-500 h-full rounded-full" style={{ width: `${pct(plurCount)}%` }} />
            </div>
            <span className="text-[10px] text-yellow-600 font-semibold mt-1.5">{pct(plurCount)}% of deck</span>
          </div>

          {/* Mixed Stat */}
          <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 flex flex-col justify-between">
            <span className="text-xs font-semibold text-purple-800">Mixed Ending (-nis, -el)</span>
            <div className="flex items-baseline gap-1.5 mt-3">
              <span className="text-3xl font-bold font-display text-purple-900">{mixedCount}</span>
              <span className="text-xs text-purple-600 font-medium">cards</span>
            </div>
            <div className="w-full bg-purple-100 h-2 rounded-full mt-3 overflow-hidden">
              <div className="bg-purple-500 h-full rounded-full" style={{ width: `${pct(mixedCount)}%` }} />
            </div>
            <span className="text-[10px] text-purple-600 font-semibold mt-1.5">{pct(mixedCount)}% of deck</span>
          </div>

        </div>

        {/* Global Summary */}
        <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col sm:flex-row gap-4 items-center justify-between text-slate-600 text-sm">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-indigo-500 shrink-0" />
            <span>
              Total suffix combinations: <strong>{total} primary rules</strong>. All pre-loaded endings possess exactly <strong>3 fully editable native example words</strong> mapping definite articles and core meanings.
            </span>
          </div>
        </div>
      </div>

      {/* Guide & Rules Reference Sheet */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-xs">
        <h3 className="text-base font-bold text-slate-800 font-display mb-5 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-500" />
          <span>German Noun Gender Rules: Fast Cheat Sheet</span>
        </h3>

        <div className="prose prose-slate max-w-none text-slate-600 text-xs md:text-sm leading-relaxed space-y-4">
          <p>
            In German, learning noun gender (<strong>der</strong>, <strong>die</strong>, <strong>das</strong>) can feel chaotic because grammatical gender is separate from biological gender (e.g. <em>das Mädchen</em> is grammatically neutral). However, <strong>80% of German noun genders are determined by their suffix endings!</strong>
          </p>
          
          <div className="overflow-x-auto border border-slate-100 rounded-2xl mt-4">
            <table className="min-w-full divide-y divide-slate-100 text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-700 font-bold">
                <tr>
                  <th className="px-4 py-3">Gender Category</th>
                  <th className="px-4 py-3">Grammatical Article</th>
                  <th className="px-4 py-3">Reliable Suffixes</th>
                  <th className="px-4 py-3">Core Memory Hook</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-4 py-3 font-semibold text-blue-700">Masculine</td>
                  <td className="px-4 py-3"><strong>der</strong> (Blue card)</td>
                  <td className="px-4 py-3 font-mono">-ismus, -ling, -ner, -ich, -or, -ant</td>
                  <td className="px-4 py-3">Describes male agents, seasons, winds, theories.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-pink-700">Feminine</td>
                  <td className="px-4 py-3"><strong>die</strong> (Pink card)</td>
                  <td className="px-4 py-3 font-mono">-ung, -heit, -keit, -schaft, -tät, -in</td>
                  <td className="px-4 py-3">Abstract concepts turned into nouns, female jobs.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-green-700">Neutral</td>
                  <td className="px-4 py-3"><strong>das</strong> (Green card)</td>
                  <td className="px-4 py-3 font-mono">-chen, -lein, -ment, -um, -tum, -o</td>
                  <td className="px-4 py-3">Diminutives (things made small/cute), physical spaces.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-yellow-700">Plural Only</td>
                  <td className="px-4 py-3"><strong>die</strong> (Yellow card)</td>
                  <td className="px-4 py-3 font-mono">-leute, -eltern, -ferien, -ien</td>
                  <td className="px-4 py-3">Unified teams, double parentage, collective sets.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-purple-700">Mixed / Shared</td>
                  <td className="px-4 py-3"><strong>der / die / das</strong> (Purple card)</td>
                  <td className="px-4 py-3 font-mono">-nis, -el, -er, -e</td>
                  <td className="px-4 py-3">Suffixes that can take multiple genders depending on the specific word (e.g. das Geheimnis, die Erlaubnis).</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-5 p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/50 space-y-2">
            <h4 className="font-bold text-indigo-900 text-xs uppercase tracking-wider">💡 Pro Learning Strategy:</h4>
            <ul className="list-disc list-inside space-y-1 text-slate-700 text-xs">
              <li><strong>Do not learn nouns in isolation.</strong> Always learn a noun together with its article: e.g. don't write <em>"Auto = car"</em>, write <em>"das Auto = the car"</em>.</li>
              <li><strong>Spot the suffix pattern:</strong> If you see a word like <em>Möglichkeit</em>, check the last letters. Since it ends with <span className="font-semibold">-keit</span>, it is 100% feminine: <em>die Möglichkeit</em>.</li>
              <li>Use the <strong>Interactive Practice Game</strong> in the next tab to test your retention and speed under pressure.</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
};
