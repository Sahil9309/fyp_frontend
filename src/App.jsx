import React, { useState } from 'react';
import StatCard from './components/StatCard';
import VideoStream from './components/VideoStream';
import ControlPanel from './components/ControlPanel';
import Alerts from './components/Alerts';

function App() {
  const [isStreaming, setIsStreaming] = useState(false);
  // These states will eventually be updated live via WebSockets from Python
  // eslint-disable-next-line no-unused-vars
  const [counts, setCounts] = useState({ vehicles: { incoming: 0, outgoing: 0 } });
  // eslint-disable-next-line no-unused-vars
  const [lastUpdate, setLastUpdate] = useState(new Date().toLocaleTimeString());
  // eslint-disable-next-line no-unused-vars
  const [trends, setTrends] = useState({ vehicles: 0 });
  // eslint-disable-next-line no-unused-vars
  const [alerts, setAlerts] = useState([]);

  const handleStart = () => setIsStreaming(true);
  const handleStop = () => setIsStreaming(false);
  const totalVehicles = counts.vehicles.incoming + counts.vehicles.outgoing;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#1a1333] via-[#24104f] to-[#2d1b4a] text-white p-0 flex flex-col">
      <div className="flex flex-row h-screen w-full gap-8 px-12 py-12 items-center justify-center">
        {/* Left: Control Panel */}
        <ControlPanel 
          onStart={handleStart} 
          onStop={handleStop} 
          isStreaming={isStreaming} 
        />

        {/* Middle: Video Stream */}
        <div className="flex-1 flex items-center justify-center h-full">
          <VideoStream 
            isStreaming={isStreaming} 
            streamUrl="http://localhost:5000/video_feed" 
          />
        </div>

        {/* Right: Statistics & Alerts */}
        <div className="w-80 min-w-[18rem] max-w-xs h-full flex flex-col gap-4 backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 shadow-2xl shadow-purple-900/30 overflow-y-auto">
          {/* Detection Counts */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                📊 Detection
              </h2>
              <span className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded-full border border-white/10 whitespace-nowrap">
                {lastUpdate}
              </span>
            </div>
            <div className="space-y-2">
              <StatCard 
                title="Vehicles" 
                countUp={counts.vehicles.incoming} 
                countDown={counts.vehicles.outgoing} 
                colorClass="border-purple-500"
                lastUpdate={lastUpdate}
                trend={trends.vehicles}
              />
              <div className="backdrop-blur-lg bg-gradient-to-br from-white/10 to-white/5 border border-white/20 hover:border-purple-400/50 p-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
                <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Total</p>
                <p className="text-3xl font-black bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent mt-1">
                  {totalVehicles}
                </p>
              </div>
            </div>
          </div>
          {/* System Alerts */}
          <div className="mt-2">
            <h2 className="text-sm font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              ⚡ Status
            </h2>
            <Alerts alerts={alerts} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;