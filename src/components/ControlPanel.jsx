import React from 'react';

export default function ControlPanel({ onStart, onStop, isStreaming }) {
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log("File selected:", file.name);
      // Here you will eventually send the file to your Python backend via an API
    }
  };

  return (
    <div className="backdrop-blur-lg bg-gradient-to-br from-white/10 to-white/5 border border-white/20 p-4 rounded-2xl flex flex-col gap-4 transition-all duration-300 hover:border-purple-400/50 hover:shadow-xl hover:shadow-purple-500/20 h-full">
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/30 to-blue-500/20 border border-purple-500/30">
          <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m6 2a8 8 0 11-16 0 8 8 0 0116 0zm-8 7v2m0-6V7m0 10v2" />
          </svg>
        </div>
        <h2 className="text-sm font-black bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent uppercase tracking-wide">
          Control
        </h2>
      </div>
      
      <div className="space-y-2 flex-1 flex flex-col">
        <label className="block text-xs font-bold text-gray-300 uppercase tracking-widest">📹 Upload</label>
        <div className="relative group flex-1 flex">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg blur-sm opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <input 
            type="file" 
            accept="video/mp4,video/avi"
            onChange={handleFileUpload}
            className="relative block w-full text-xs text-gray-400 file:mr-2 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-gradient-to-r file:from-purple-600 file:to-blue-600 file:text-white hover:file:shadow-lg hover:file:shadow-purple-500/50 hover:file:from-purple-500 hover:file:to-blue-500 transition-all cursor-pointer file:uppercase file:tracking-wide file:transition-all file:duration-300"
          />
        </div>
      </div>

      <div className="flex gap-2 mt-auto">
        <button 
          onClick={onStart}
          disabled={isStreaming}
          className={`flex-1 py-2 px-3 rounded-lg font-bold uppercase text-xs tracking-wide transition-all duration-300 flex items-center justify-center gap-1 relative overflow-hidden ${
            isStreaming 
              ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed opacity-50' 
              : 'bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white shadow-lg hover:shadow-emerald-500/40 active:scale-95 hover:-translate-y-0.5'
          }`}
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
          </svg>
          {isStreaming ? 'ON' : 'Start'}
        </button>
        <button 
          onClick={onStop}
          disabled={!isStreaming}
          className={`flex-1 py-2 px-3 rounded-lg font-bold uppercase text-xs tracking-wide transition-all duration-300 flex items-center justify-center gap-1 relative overflow-hidden ${
            !isStreaming 
              ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed opacity-50' 
              : 'bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white shadow-lg hover:shadow-rose-500/40 active:scale-95 hover:-translate-y-0.5'
          }`}
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V4a2 2 0 00-2-2H4zm0 2h12v12H4V4z" clipRule="evenodd" />
          </svg>
          Stop
        </button>
      </div>
    </div>
  );
}