import React from 'react';

export default function Alerts({ alerts }) {
  if (alerts.length === 0) {
    return (
      <div className="backdrop-blur-lg bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 border border-emerald-500/30 p-3 rounded-lg transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/20">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/20">
            <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zm-11-1a1 1 0 11-2 0 1 1 0 012 0z" clipRule="evenodd" />
            </svg>
          </div>
          <p className="text-xs text-emerald-300 font-semibold">✓ No Alerts • All Good</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {alerts.map((alert, idx) => (
        <div key={idx} className="backdrop-blur-lg bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/30 p-3 rounded-lg flex items-start gap-2 transition-all duration-300 hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/20">
          <div className="p-1.5 rounded-lg bg-amber-500/20 flex-shrink-0">
            <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <p className="text-xs text-amber-200 font-medium">{alert}</p>
        </div>
      ))}
    </div>
  );
}
