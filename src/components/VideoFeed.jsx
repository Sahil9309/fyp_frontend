// components/VideoFeed.jsx
export default function VideoFeed() {
  return (
    <div className="bg-gray-900 rounded-2xl p-4 shadow-md">
      <h2 className="text-gray-300 mb-2">Live Feed</h2>
      <img
        src="http://localhost:8000/video_feed"
        alt="Live Stream"
        className="rounded-xl"
      />
    </div>
  );
}