import React from 'react';

// eslint-disable-next-line no-unused-vars
export default function StatCard({ title, countUp, countDown, colorClass, lastUpdate, trend }) {
  const trendIcon = trend && trend > 0 ? '↑' : trend && trend < 0 ? '↓' : '→';
  const trendColor = trend && trend > 0 ? 'text-emerald-400' : trend && trend < 0 ? 'text-rose-400' : 'text-gray-400';
  
  return (
    <div className="backdrop-blur-lg bg-gradient-to-br from-white/10 to-white/5 border border-white/20 p-4 rounded-xl transition-all duration-300 hover:border-purple-400/50 hover:shadow-lg hover:shadow-purple-500/30 group">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-0.5 h-5 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full"></div>
          <h3 className="text-sm font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent uppercase tracking-wide">
            {title}
          </h3>
        </div>
        {trend !== undefined && (
          <span className={`text-lg font-bold animate-pulse ${trendColor}`}>{trendIcon}</span>
        )}
      </div>
      
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="p-3 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-500/30 group-hover:border-blue-500/60 transition-all duration-300">
          <p className="text-xs text-blue-300 font-bold uppercase tracking-wider mb-1">↓ In</p>
          <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            {countUp}
          </p>
        </div>
        <div className="p-3 rounded-lg bg-gradient-to-br from-orange-500/20 to-red-500/10 border border-orange-500/30 group-hover:border-orange-500/60 transition-all duration-300">
          <p className="text-xs text-orange-300 font-bold uppercase tracking-wider mb-1">↑ Out</p>
          <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
            {countDown}
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-between pt-2 border-t border-white/10">
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50"></div>
          <p className="text-xs text-emerald-400 font-semibold">Live</p>
        </div>
        {lastUpdate && (
          <p className="text-xs text-gray-500">{lastUpdate}</p>
        )}
      </div>
    </div>
  );
}