import React, { useState } from 'react';
import { Zap, Clock, Database, BarChart3, RotateCcw } from 'lucide-react';

const MaterializedViews: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<{ val: string, source: string } | null>(null);
  const [executionTime, setExecutionTime] = useState<number | null>(null);

  const runLiveQuery = () => {
    setLoading(true);
    setData(null);
    setExecutionTime(null);
    const start = Date.now();
    
    setTimeout(() => {
      setLoading(false);
      setData({ val: "$1.24 Billion", source: "Live Aggregation" });
      setExecutionTime(Date.now() - start);
    }, 4000); // 4 seconds delay
  };

  const readMaterializedView = () => {
    setLoading(true);
    setData(null);
    setExecutionTime(null);
    const start = Date.now();

    setTimeout(() => {
      setLoading(false);
      setData({ val: "$1.24 Billion", source: "Materialized View Snapshot" });
      setExecutionTime(Date.now() - start);
    }, 200); // 0.2 seconds delay
  };

  return (
    <div className="p-6 md:p-8 flex flex-col h-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Zap className="text-yellow-400" />
          The Nuclear Option (Materialized Views)
        </h2>
        <p className="text-slate-400 text-lg">
          For massive aggregations (e.g., "Sales last 5 years"), even indexes are too slow. 
          A Materialized View pre-calculates the result and stores it as a physical table. 
          It trades data freshness for read speed.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Dashboard Preview */}
        <div className="flex-1 w-full bg-slate-900 border border-slate-800 rounded-xl p-8 shadow-2xl relative overflow-hidden min-h-[300px]">
           <div className="flex items-center justify-between mb-8 border-b border-slate-700 pb-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <BarChart3 /> Executive Dashboard
              </h3>
              <div className="text-xs text-slate-500 uppercase font-bold">Q4 Report</div>
           </div>

           <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
                <div className="text-sm text-slate-400 mb-2">Total Revenue (5 Years)</div>
                <div className="text-4xl font-bold text-white min-h-[3rem] flex items-center">
                  {loading ? (
                    <div className="flex items-center gap-2 text-lg text-slate-400">
                       <RotateCcw className="animate-spin text-blue-500" /> Calculating...
                    </div>
                  ) : data ? (
                    <span className="animate-in fade-in zoom-in duration-300">{data.val}</span>
                  ) : (
                    <span className="text-slate-600 text-lg">--</span>
                  )}
                </div>
                {data && (
                  <div className="mt-2 text-xs flex items-center gap-1">
                    <Database className="w-3 h-3" />
                    <span className={data.source.includes('Live') ? 'text-blue-400' : 'text-yellow-400'}>
                      Source: {data.source}
                    </span>
                  </div>
                )}
              </div>
              
              {/* Dummy cards for visual effect */}
              <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 opacity-50">
                <div className="text-sm text-slate-400 mb-2">Active Regions</div>
                <div className="text-4xl font-bold text-white">14</div>
              </div>
           </div>
           
           {executionTime !== null && (
             <div className="absolute bottom-0 left-0 right-0 p-3 bg-slate-800/80 backdrop-blur border-t border-slate-700 flex justify-center">
                <span className={`font-mono text-sm ${executionTime > 1000 ? 'text-red-400' : 'text-emerald-400'}`}>
                  Query Time: {(executionTime / 1000).toFixed(2)}s
                </span>
             </div>
           )}
        </div>

        {/* Controls */}
        <div className="lg:w-80 flex flex-col gap-6">
           {/* Option 1 */}
           <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-colors">
              <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                 <Clock className="w-4 h-4 text-blue-400" /> Live Query
              </h4>
              <p className="text-xs text-slate-400 mb-4">
                 Runs <code>SUM(amount)</code> over 500M rows. Always fresh, but slow.
              </p>
              <button 
                onClick={runLiveQuery}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white py-2 rounded-lg font-medium transition-colors"
              >
                Run Live Query
              </button>
           </div>

           {/* Option 2 */}
           <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-yellow-500/50 transition-colors">
              <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                 <Zap className="w-4 h-4 text-yellow-400" /> Read Materialized View
              </h4>
              <p className="text-xs text-slate-400 mb-4">
                 Reads pre-computed table. Instant, but data might be 1 hour old.
              </p>
              <button 
                onClick={readMaterializedView}
                disabled={loading}
                className="w-full bg-yellow-600 hover:bg-yellow-500 disabled:opacity-50 text-white py-2 rounded-lg font-medium transition-colors"
              >
                Read View
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MaterializedViews;
