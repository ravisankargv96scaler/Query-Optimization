import React, { useState } from 'react';
import { Code2, ArrowRight, Check, X, Search, Database } from 'lucide-react';

const Sargability: React.FC = () => {
  const [activeExample, setActiveExample] = useState(0);
  const [viewState, setViewState] = useState<'none' | 'slow' | 'fast'>('none');

  const examples = [
    {
      title: "Leading Wildcards",
      description: "Using a wildcard at the start of a string prevents the B-Tree from being used. It's like finding a word in a dictionary that ends with 'ing' - you have to read the whole book.",
      badCode: "SELECT * FROM Users WHERE name LIKE '%Bob'",
      goodCode: "SELECT * FROM Users WHERE name LIKE 'Bob%'",
      column: "name",
      badExplanation: "Scan: Engine reads every name.",
      goodExplanation: "Seek: Engine jumps to 'B' section."
    },
    {
      title: "Functions on Columns",
      description: "Wrapping a column in a function hides the raw data from the index. The DB must calculate the function result for every row.",
      badCode: "WHERE YEAR(created_at) = 2023",
      goodCode: "WHERE created_at BETWEEN '2023-01-01' AND '2023-12-31'",
      column: "created_at",
      badExplanation: "Scan: Calculates YEAR() for every row.",
      goodExplanation: "Range Seek: Jumps to 2023 start date."
    },
    {
      title: "Implicit Conversion",
      description: "Comparing mismatched data types (e.g. String column vs Number) forces the DB to convert every row value before comparing.",
      badCode: "WHERE phone_number = 5551234  -- (phone is VARCHAR)",
      goodCode: "WHERE phone_number = '5551234'",
      column: "phone_number",
      badExplanation: "Scan: CAST(phone) run on every row.",
      goodExplanation: "Seek: Direct string comparison."
    }
  ];

  const current = examples[activeExample];

  return (
    <div className="p-6 md:p-8 flex flex-col h-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Code2 className="text-purple-400" />
          SARGability (Search ARGument ABLE)
        </h2>
        <p className="text-slate-400 text-lg">
          Even with indexes, a poorly written query can force a full table scan. 
          A query is "SARGable" if the engine can utilize the index to seek data.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Navigation List */}
        <div className="lg:col-span-3 flex flex-col gap-2">
           {examples.map((ex, idx) => (
             <button
               key={idx}
               onClick={() => { setActiveExample(idx); setViewState('none'); }}
               className={`text-left p-4 rounded-lg border transition-all ${
                 activeExample === idx 
                   ? 'bg-purple-500/10 border-purple-500 text-purple-200' 
                   : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
               }`}
             >
               <div className="font-bold text-sm">{ex.title}</div>
             </button>
           ))}
        </div>

        {/* Code Comparison */}
        <div className="lg:col-span-9 flex flex-col gap-6">
           <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
              <p className="text-slate-300 mb-6">{current.description}</p>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Bad Example */}
                <div className={`
                    border rounded-xl overflow-hidden transition-all duration-300
                    ${viewState === 'slow' ? 'ring-2 ring-red-500 bg-red-900/10' : 'border-slate-700 bg-slate-950'}
                `}>
                   <div className="bg-red-900/20 p-3 border-b border-red-900/20 flex justify-between items-center">
                     <span className="text-red-400 font-bold text-sm flex items-center gap-2">
                       <X className="w-4 h-4" /> Non-SARGable (Slow)
                     </span>
                     <button 
                       onClick={() => setViewState('slow')}
                       className="text-xs bg-red-900/40 hover:bg-red-900/60 text-red-200 px-2 py-1 rounded transition-colors"
                     >
                       Test Query
                     </button>
                   </div>
                   <div className="p-4 font-mono text-sm text-red-200">
                     {current.badCode}
                   </div>
                   {viewState === 'slow' && (
                     <div className="p-4 bg-red-900/20 border-t border-red-900/20 flex items-center gap-3 animate-pulse">
                        <Database className="w-5 h-5 text-red-500" />
                        <span className="text-red-400 text-sm font-bold">FULL INDEX SCAN DETECTED</span>
                     </div>
                   )}
                </div>

                {/* Good Example */}
                <div className={`
                    border rounded-xl overflow-hidden transition-all duration-300
                    ${viewState === 'fast' ? 'ring-2 ring-emerald-500 bg-emerald-900/10' : 'border-slate-700 bg-slate-950'}
                `}>
                   <div className="bg-emerald-900/20 p-3 border-b border-emerald-900/20 flex justify-between items-center">
                     <span className="text-emerald-400 font-bold text-sm flex items-center gap-2">
                       <Check className="w-4 h-4" /> SARGable (Fast)
                     </span>
                     <button 
                       onClick={() => setViewState('fast')}
                       className="text-xs bg-emerald-900/40 hover:bg-emerald-900/60 text-emerald-200 px-2 py-1 rounded transition-colors"
                     >
                       Test Query
                     </button>
                   </div>
                   <div className="p-4 font-mono text-sm text-emerald-200">
                     {current.goodCode}
                   </div>
                   {viewState === 'fast' && (
                     <div className="p-4 bg-emerald-900/20 border-t border-emerald-900/20 flex items-center gap-3">
                        <Search className="w-5 h-5 text-emerald-500" />
                        <span className="text-emerald-400 text-sm font-bold">INDEX SEEK (O(log N))</span>
                     </div>
                   )}
                </div>
              </div>
           </div>

           {/* Explanation Box */}
           <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 min-h-[100px] flex items-center justify-center text-center">
              {viewState === 'none' && <p className="text-slate-500">Click "Test Query" above to see the database reaction.</p>}
              {viewState === 'slow' && (
                 <div className="text-red-300 animate-in fade-in slide-in-from-bottom-2">
                    <h4 className="font-bold mb-1">Why it's slow:</h4>
                    {current.badExplanation}
                 </div>
              )}
              {viewState === 'fast' && (
                 <div className="text-emerald-300 animate-in fade-in slide-in-from-bottom-2">
                    <h4 className="font-bold mb-1">Why it's fast:</h4>
                    {current.goodExplanation}
                 </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Sargability;
