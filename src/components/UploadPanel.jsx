// components/UploadPanel.jsx
import { UploadCloud } from "lucide-react";

export default function UploadPanel() {
  return (
    <div className="h-full p-6 flex flex-col justify-between bg-gray-900/40 backdrop-blur-lg">

      <div>
        <h2 className="text-lg font-semibold mb-6 text-blue-400">
          Input Source
        </h2>

        <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-700 rounded-2xl p-6 cursor-pointer hover:border-blue-400 transition">
          <UploadCloud size={40} className="text-gray-400" />
          <p className="mt-3 text-sm text-gray-400">
            Upload Video
          </p>
          <input type="file" className="hidden" />
        </label>
      </div>

      <div className="text-xs text-gray-500">
        Supported: MP4, RTSP, Webcam
      </div>

    </div>
  );
}