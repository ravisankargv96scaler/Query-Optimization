import React, { useState, useEffect, useRef } from 'react';
import { Search, AlertTriangle, Play, RefreshCw, Cpu } from 'lucide-react';

const FullTableScan: React.FC = () => {
  const GRID_SIZE = 440; // Total boxes
  const [isScanning, setIsScanning] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [needleIndex, setNeedleIndex] = useState<number>(Math.floor(Math.random() * GRID_SIZE));
  const [found, setFound] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  
  const timerRef = useRef<number | null>(null);
  const scanIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    // Reset on mount
    reset();
    return () => clearAllIntervals();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clearAllIntervals = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
  };

  const reset = () => {
    clearAllIntervals();
    setIsScanning(false);
    setCurrentIndex(-1);
    setFound(false);
    setElapsedTime(0);
    setNeedleIndex(Math.floor(Math.random() * GRID_SIZE));
  };

  const startScan = () => {
    if (isScanning || found) return;
    
    setIsScanning(true);
    setCurrentIndex(0);
    
    const startTime = Date.now();
    
    timerRef.current = window.setInterval(() => {
      setElapsedTime(Date.now() - startTime);
    }, 50);

    // Speed of scan
    scanIntervalRef.current = window.setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        if (next === needleIndex) {
          clearAllIntervals();
          setFound(true);
          setIsScanning(false);
          return next;
        }
        if (next >= GRID_SIZE) {
          clearAllIntervals();
          setIsScanning(false);
          return prev;
        }
        return next;
      });
    }, 10); // 10ms per row scan speed
  };

  return (
    <div className="p-6 md:p-8 flex flex-col h-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Search className="text-red-500" />
          The Full Table Scan (O(N))
        </h2>
        <p className="text-slate-400 text-lg">
          When a database has no index to help it find a specific record, it must check every single row sequentially. 
          This is called a "Full Table Scan". It is resource-intensive and slow for large datasets.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 flex-grow">
        {/* Visualizer */}
        <div className="flex-1 bg-slate-950 p-4 rounded-xl border border-slate-800 shadow-inner relative">
          <div className="grid grid-cols-[repeat(auto-fill,minmax(12px,1fr))] gap-1 h-[400px] content-start overflow-hidden">
            {Array.from({ length: GRID_SIZE }).map((_, i) => {
              const isScanned = i <= currentIndex;
              const isCurrent = i === currentIndex;
              const isTarget = i === needleIndex && found;

              let bgClass = 'bg-slate-800';
              if (isTarget) bgClass = 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.8)] z-10 scale-150 transition-transform';
              else if (isCurrent) bgClass = 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] z-10 scale-125';
              else if (isScanned) bgClass = 'bg-slate-700';

              return (
                <div
                  key={i}
                  className={`h-3 w-3 rounded-sm transition-colors duration-75 ${bgClass}`}
                />
              );
            })}
          </div>
          
          {/* Overlay Status */}
          <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur border border-slate-700 p-4 rounded-lg flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Scanned Rows</div>
              <div className="text-2xl font-mono text-white">
                {currentIndex === -1 ? 0 : currentIndex + 1} / {GRID_SIZE}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Time Elapsed</div>
              <div className={`text-2xl font-mono ${found ? 'text-emerald-400' : 'text-white'}`}>
                {elapsedTime}ms
              </div>
            </div>
          </div>
        </div>

        {/* Controls & Metrics */}
        <div className="lg:w-80 flex flex-col gap-6">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4">Query Control</h3>
            <div className="space-y-4">
              <button
                onClick={startScan}
                disabled={isScanning || found}
                className={`w-full py-3 px-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                  isScanning || found
                    ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                    : 'bg-red-600 hover:bg-red-500 text-white shadow-lg hover:shadow-red-500/20'
                }`}
              >
                {isScanning ? <RefreshCw className="animate-spin" /> : <Play fill="currentColor" />}
                {isScanning ? 'Scanning...' : found ? 'Needle Found!' : 'Run Unoptimized Query'}
              </button>
              
              <button
                onClick={reset}
                className="w-full py-2 px-4 rounded-lg font-medium text-slate-400 hover:text-white hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" /> Reset Simulation
              </button>
            </div>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex-grow">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-orange-400" /> Server Metrics
            </h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">CPU Load</span>
                  <span className={isScanning ? 'text-red-400 font-bold' : 'text-slate-400'}>
                    {isScanning ? '98%' : '5%'}
                  </span>
                </div>
                <div className="h-4 bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${isScanning ? 'bg-red-500 w-[98%]' : 'bg-emerald-500 w-[5%]'}`} 
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Disk I/O</span>
                  <span className={isScanning ? 'text-red-400 font-bold' : 'text-slate-400'}>
                    {isScanning ? 'High (Sequential)' : 'Idle'}
                  </span>
                </div>
                <div className="h-4 bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${isScanning ? 'bg-orange-500 w-[85%]' : 'bg-blue-500 w-[2%]'}`} 
                  />
                </div>
              </div>

              {found && (
                <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <p className="text-sm text-red-200">
                    <strong>Inefficient:</strong> The database had to check {needleIndex + 1} records just to find one. 
                    If the table had 1 million rows, this would crush the server.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullTableScan;
