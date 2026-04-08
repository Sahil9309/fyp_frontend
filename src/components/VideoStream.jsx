import React from 'react';

export default function VideoStream({ streamUrl, isStreaming }) {
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="absolute -inset-2 bg-gradient-to-br from-purple-700/40 via-blue-700/30 to-cyan-700/30 rounded-3xl blur-2xl opacity-40"></div>
        <div className="relative w-full h-full flex flex-col items-center justify-center backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl shadow-2xl shadow-purple-900/30 p-0">
          {isStreaming ? (
            <>
              <img 
                src={streamUrl} 
                alt="YOLOv8 Live Tracking Stream" 
                className="w-full h-full object-contain rounded-2xl"
              />
              <div className="absolute top-6 right-6 flex items-center gap-2 backdrop-blur-xl bg-white/10 border border-white/20 px-4 py-2 rounded-xl">
                <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse shadow-lg shadow-rose-500/60"></div>
                <span className="text-rose-400 text-xs font-bold uppercase tracking-wider drop-shadow-lg">● LIVE</span>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center w-full h-full">
              {/* Large gradient icon (from provided image) */}
              <div className="mb-6">
                <div className="w-32 h-32 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-400 shadow-2xl">
                  {/* Example: Bar chart icon, replace with your own SVG if needed */}
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="32" r="32" fill="url(#paint0_linear)" />
                    <rect x="18" y="36" width="6" height="10" rx="2" fill="#fff" />
                    <rect x="28" y="26" width="6" height="20" rx="2" fill="#fff" />
                    <rect x="38" y="16" width="6" height="30" rx="2" fill="#fff" />
                    <defs>
                      <linearGradient id="paint0_linear" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#a78bfa" />
                        <stop offset="1" stopColor="#06b6d4" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Upload Robot Files</h2>
              <p className="text-base text-gray-300">Select URDF and mesh files to load your robot</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}