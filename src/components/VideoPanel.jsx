// components/VideoPanel.jsx
import { motion } from "framer-motion";

export default function VideoPanel() {
  return (
    <div className="w-[90%] h-[85%] bg-black rounded-3xl overflow-hidden shadow-2xl border border-gray-800 relative">

      <motion.img
        src="http://localhost:8000/video_feed"
        alt="Live Feed"
        className="w-full h-full object-cover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      />

      {/* Overlay */}
      <div className="absolute top-4 left-4 bg-black/60 px-4 py-2 rounded-xl text-sm text-green-400">
        ● LIVE
      </div>

    </div>
  );
}