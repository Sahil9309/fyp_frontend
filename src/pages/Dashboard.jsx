// pages/Dashboard.jsx
import VideoPanel from "../components/VideoPanel";
import UploadPanel from "../components/UploadPanel";
import StatsPanel from "../components/StatsPanel";

export default function Dashboard() {
  return (
    <div className="h-screen bg-gray-950 text-white flex overflow-hidden">
      
      {/* LEFT - Upload */}
      <div className="w-1/5 border-r border-gray-800">
        <UploadPanel />
      </div>

      {/* CENTER - Video */}
      <div className="w-3/5 flex items-center justify-center">
        <VideoPanel />
      </div>

      {/* RIGHT - Stats */}
      <div className="w-1/5 border-l border-gray-800">
        <StatsPanel />
      </div>

    </div>
  );
}