import React, { useState } from 'react';
import { Network, HelpCircle, Layers, ArrowRight, AlertOctagon, CheckCircle2 } from 'lucide-react';

const QueryPlanner: React.FC = () => {
  const [hoveredPlan, setHoveredPlan] = useState<'bad' | 'good' | null>(null);

  const PlanNode = ({ type, label, subtext, color }: { type: string, label: string, subtext: string, color: string }) => (
    <div className={`
      relative p-4 rounded-lg border-2 w-48 text-center transition-transform hover:scale-105
      ${color} bg-slate-900 shadow-xl z-10
    `}>
      <div className="text-xs uppercase tracking-wider font-bold opacity-70 mb-1">{type}</div>
      <div className="font-bold text-white mb-1">{label}</div>
      <div className="text-xs opacity-80">{subtext}</div>
    </div>
  );

  return (
    <div className="p-6 md:p-8 flex flex-col h-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Network className="text-blue-400" />
          The Query Planner (The Brain)
        </h2>
        <p className="text-slate-400 text-lg">
          Before running SQL, the database calculates the most efficient "Execution Plan" based on statistics and indexes.
          Comparing execution plans is the #1 way to debug slow queries.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Bad Plan */}
        <div 
          className="relative group cursor-default"
          onMouseEnter={() => setHoveredPlan('bad')}
          onMouseLeave={() => setHoveredPlan(null)}
        >
          <div className="absolute inset-0 bg-red-500/5 rounded-2xl -m-4 transition-opacity opacity-0 group-hover:opacity-100 border border-red-500/20" />
          
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-red-400 flex items-center gap-2">
              <AlertOctagon className="w-5 h-5" /> Bad Plan
            </h3>
            <span className="text-xs font-mono bg-red-900/50 text-red-200 px-2 py-1 rounded">Cost: 10,400,300</span>
          </div>

          <div className="flex flex-col items-center gap-8 relative py-4">
             {/* Flow Lines */}
             <div className="absolute h-full w-0.5 bg-slate-700 left-1/2 -translate-x-1/2 top-0 z-0"></div>

             <PlanNode 
               type="Iterator" 
               label="Nested Loop Join" 
               subtext="For every user, scan all orders" 
               color="border-red-500 text-red-100" 
             />
             
             <div className="flex gap-12 w-full justify-center z-10">
                <PlanNode 
                  type="Scan" 
                  label="Table Scan (Users)" 
                  subtext="1M Rows" 
                  color="border-orange-500 text-orange-100" 
                />
                <PlanNode 
                  type="Scan" 
                  label="Table Scan (Orders)" 
                  subtext="10M Rows (Repeated)" 
                  color="border-red-600 text-red-100" 
                />
             </div>
          </div>
          
          {hoveredPlan === 'bad' && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 bg-slate-800 border border-red-500 p-4 rounded-xl shadow-2xl z-50 text-sm">
               <h4 className="font-bold text-red-400 mb-2">Why is this slow?</h4>
               <p className="text-slate-300">
                 Without an index on the join column (user_id), the DB essentially does a "Loop inside a Loop". 
                 It checks 10 million orders for <strong>every single one</strong> of the 1 million users. 
                 Complexity: O(M * N).
               </p>
            </div>
          )}
        </div>

        {/* Good Plan */}
        <div 
          className="relative group cursor-default"
          onMouseEnter={() => setHoveredPlan('good')}
          onMouseLeave={() => setHoveredPlan(null)}
        >
          <div className="absolute inset-0 bg-emerald-500/5 rounded-2xl -m-4 transition-opacity opacity-0 group-hover:opacity-100 border border-emerald-500/20" />

          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" /> Optimized Plan
            </h3>
            <span className="text-xs font-mono bg-emerald-900/50 text-emerald-200 px-2 py-1 rounded">Cost: 550</span>
          </div>

          <div className="flex flex-col items-center gap-8 relative py-4">
             {/* Flow Lines */}
             <div className="absolute h-full w-0.5 bg-slate-700 left-1/2 -translate-x-1/2 top-0 z-0"></div>

             <PlanNode 
               type="Join" 
               label="Hash Match / Merge" 
               subtext="Efficient matching" 
               color="border-emerald-500 text-emerald-100" 
             />
             
             <div className="flex gap-12 w-full justify-center z-10">
                <PlanNode 
                  type="Scan" 
                  label="Index Scan (Users)" 
                  subtext="Sorted Stream" 
                  color="border-emerald-600 text-emerald-100" 
                />
                <PlanNode 
                  type="Seek" 
                  label="Index Seek (Orders)" 
                  subtext="Direct Lookups" 
                  color="border-emerald-600 text-emerald-100" 
                />
             </div>
          </div>

          {hoveredPlan === 'good' && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 bg-slate-800 border border-emerald-500 p-4 rounded-xl shadow-2xl z-50 text-sm">
               <h4 className="font-bold text-emerald-400 mb-2">Why is this fast?</h4>
               <p className="text-slate-300">
                 With Indexes on <code>user_id</code>, the DB can perform a Hash Join or Merge Join. 
                 It reads inputs efficiently in parallel or uses the sorted nature of the index to zip them together.
               </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-12 bg-slate-800 p-6 rounded-lg border border-slate-700">
         <div className="flex items-start gap-4">
            <HelpCircle className="w-6 h-6 text-blue-400 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white mb-1">Did you know?</h4>
              <p className="text-slate-400 text-sm">
                You can view these plans in most databases by prefixing your query with <code>EXPLAIN</code> (Postgres/MySQL) or pressing Ctrl+L in SQL Server Management Studio.
              </p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default QueryPlanner;
