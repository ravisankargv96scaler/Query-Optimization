import React, { useState } from 'react';
import { Database, Search, ArrowDown, Zap } from 'lucide-react';

const IndexingBasics: React.FC = () => {
  const [searchValue, setSearchValue] = useState<string>('');
  const [activeNodes, setActiveNodes] = useState<number[]>([]);
  const [foundNode, setFoundNode] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'searching' | 'found' | 'not-found'>('idle');
  const [logs, setLogs] = useState<string[]>([]);

  // Simple B-Tree Structure for visualization
  // Root: 40
  // L1 Left: 20, Right: 60
  // Leaves: [10, 30] [50, 70]
  // Values: 10, 20, 30, 40, 50, 60, 70
  
  const treeData = {
    root: { id: 1, val: 40, type: 'root' },
    branches: [
      { id: 2, val: 20, parent: 1, type: 'branch', position: 'left' },
      { id: 3, val: 60, parent: 1, type: 'branch', position: 'right' }
    ],
    leaves: [
      { id: 4, val: 10, parent: 2, type: 'leaf' },
      { id: 5, val: 30, parent: 2, type: 'leaf' },
      { id: 6, val: 50, parent: 3, type: 'leaf' },
      { id: 7, val: 70, parent: 3, type: 'leaf' }
    ]
  };

  const validValues = [10, 20, 30, 40, 50, 60, 70];

  const handleSeek = () => {
    const val = parseInt(searchValue);
    if (isNaN(val)) return;

    setStatus('searching');
    setActiveNodes([]);
    setFoundNode(null);
    setLogs([]);
    
    // Animation Sequence
    const sequence: { node: number, delay: number, msg: string }[] = [];
    let currentTime = 0;

    // 1. Visit Root
    sequence.push({ node: 1, delay: currentTime, msg: `Checking Root Node (40). Is ${val} < or > 40?` });
    currentTime += 800;

    // 2. Logic to branch
    let nextNodeId = -1;
    if (val === 40) {
       // Found at root (simplified for viz, usually trees store data at leaves or just keys)
       // Let's assume we must go to leaves or matches found at branches. 
       // For this visual, let's treat it as finding the key.
    } else if (val < 40) {
        nextNodeId = 2; // Left Branch
    } else {
        nextNodeId = 3; // Right Branch
    }

    if (val !== 40) {
        const branchVal = nextNodeId === 2 ? 20 : 60;
        sequence.push({ node: nextNodeId, delay: currentTime, msg: `Moving to ${nextNodeId === 2 ? 'Left' : 'Right'} Branch (${branchVal}). comparing ${val}...` });
        currentTime += 800;
        
        // 3. Logic to leaf
        let leafId = -1;
        if (val === branchVal) {
            // Found at branch
        } else if (nextNodeId === 2) {
            if (val < 20) leafId = 4;
            else leafId = 5;
        } else {
            if (val < 60) leafId = 6;
            else leafId = 7;
        }

        if (val !== branchVal && validValues.includes(val)) {
             sequence.push({ node: leafId, delay: currentTime, msg: `Found Leaf Node with value ${val}. Pointer to data retrieved.` });
        } else if (!validValues.includes(val)) {
             // Not found path visualization (simplified: just go to closest leaf)
             sequence.push({ node: leafId, delay: currentTime, msg: `Arrived at Leaf. Value ${val} not found.` });
        }
    }

    // Execute Animation
    sequence.forEach((step, index) => {
      setTimeout(() => {
        setActiveNodes(prev => [...prev, step.node]);
        setLogs(prev => [...prev, step.msg]);
        
        // Final Step Check
        if (index === sequence.length - 1) {
          if (validValues.includes(val)) {
             setStatus('found');
             setFoundNode(val); // Highlight specific value visual if needed
          } else {
             setStatus('not-found');
          }
        }
      }, step.delay);
    });
  };

  const Node: React.FC<{ id: number; val: number; label?: string }> = ({ id, val, label }) => {
    const isActive = activeNodes.includes(id);
    const isTarget = status === 'found' && activeNodes[activeNodes.length - 1] === id;
    
    return (
      <div className={`relative flex flex-col items-center transition-all duration-500 ${isActive ? 'scale-110' : 'scale-100'}`}>
        <div 
          className={`
            w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-xl font-bold border-4 shadow-xl z-10
            ${isTarget 
              ? 'bg-emerald-500 border-emerald-300 text-white shadow-emerald-500/50' 
              : isActive 
                ? 'bg-blue-600 border-blue-400 text-white shadow-blue-500/40' 
                : 'bg-slate-800 border-slate-600 text-slate-400'}
          `}
        >
          {val}
        </div>
        {label && <span className="absolute -bottom-6 text-xs text-slate-500 font-mono uppercase">{label}</span>}
      </div>
    );
  };

  return (
    <div className="p-6 md:p-8 flex flex-col h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Database className="text-emerald-500" />
          The B-Tree Index (O(log N))
        </h2>
        <p className="text-slate-400 text-lg">
          Instead of scanning everything, an Index organizes data in a tree structure. 
          The database traverses down the branches to find the exact leaf node containing the pointer to your data.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 flex-grow">
        {/* Visualization Area */}
        <div className="flex-1 bg-slate-950 p-8 rounded-xl border border-slate-800 relative flex flex-col items-center justify-center min-h-[400px]">
           {/* Connecting Lines (SVG Overlay) */}
           <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-slate-700 stroke-2">
              {/* Root to Branches */}
              <line x1="50%" y1="20%" x2="30%" y2="50%" />
              <line x1="50%" y1="20%" x2="70%" y2="50%" />
              
              {/* Left Branch to Leaves */}
              <line x1="30%" y1="50%" x2="15%" y2="80%" />
              <line x1="30%" y1="50%" x2="45%" y2="80%" />

              {/* Right Branch to Leaves */}
              <line x1="70%" y1="50%" x2="55%" y2="80%" />
              <line x1="70%" y1="50%" x2="85%" y2="80%" />
           </svg>

           {/* Tree Nodes */}
           <div className="w-full h-full flex flex-col justify-between py-10 relative">
              {/* Level 1: Root */}
              <div className="flex justify-center mb-12">
                 <Node id={treeData.root.id} val={treeData.root.val} label="Root" />
              </div>

              {/* Level 2: Branches */}
              <div className="flex justify-around px-20 mb-12">
                  {treeData.branches.map(b => (
                      <Node key={b.id} id={b.id} val={b.val} label="Branch" />
                  ))}
              </div>

              {/* Level 3: Leaves */}
              <div className="flex justify-between px-4">
                  {treeData.leaves.map(l => (
                      <Node key={l.id} id={l.id} val={l.val} label="Leaf" />
                  ))}
              </div>
           </div>
        </div>

        {/* Controls */}
        <div className="lg:w-80 flex flex-col gap-6">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
             <h3 className="text-lg font-semibold text-white mb-4">Index Seek</h3>
             <div className="mb-4">
               <label className="block text-sm text-slate-400 mb-2">Enter ID to Find (10-70)</label>
               <div className="flex gap-2">
                 <input 
                   type="number" 
                   value={searchValue}
                   onChange={(e) => setSearchValue(e.target.value)}
                   className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                   placeholder="e.g. 50"
                 />
                 <button 
                   onClick={handleSeek}
                   disabled={status === 'searching'}
                   className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                 >
                   <Search className="w-5 h-5" />
                 </button>
               </div>
               <p className="text-xs text-slate-500 mt-2">Valid IDs: 10, 20, 30, 40, 50, 60, 70</p>
             </div>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex-grow flex flex-col">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" /> Operation Log
            </h3>
            <div className="flex-grow bg-slate-900 rounded-lg p-3 font-mono text-sm overflow-y-auto max-h-[200px] border border-slate-700">
               {logs.length === 0 ? (
                 <span className="text-slate-600 italic">Ready to seek...</span>
               ) : (
                 <ul className="space-y-2">
                   {logs.map((log, i) => (
                     <li key={i} className="text-emerald-400 flex items-start gap-2">
                       <span className="text-slate-600 mt-0.5">&gt;</span> {log}
                     </li>
                   ))}
                 </ul>
               )}
            </div>
            {status === 'found' && (
                <div className="mt-4 flex items-center gap-2 text-emerald-400 font-bold bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20">
                    <Zap className="w-4 h-4" />
                    <span>Seek Time: 0.3ms</span>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndexingBasics;