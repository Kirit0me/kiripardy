export default function MediaRenderer({
  text,
  audio,
  video,
  image,
  images = [],
}) {
  const allImages = image ? [image] : images;

  return (
    <div className="w-full flex flex-col items-center gap-6 my-4">
      {/* Clue / Prompt Text */}
      {text && (
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight text-white drop-shadow-md max-w-5xl text-center">
          {text}
        </h2>
      )}

      {/* Video Clip */}
      {video && (
        <div className="w-full max-w-3xl rounded-2xl overflow-hidden border-2 border-zinc-700 shadow-2xl bg-black">
          <video controls autoPlay className="w-full max-h-[50vh] object-contain">
            <source src={video} type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>
        </div>
      )}

      {/* Audio Clip */}
      {audio && (
        <div className="w-full max-w-xl bg-zinc-900/90 border-2 border-yellow-400/50 p-6 rounded-2xl shadow-xl">
          <audio controls className="w-full h-12 accent-yellow-400">
            <source src={audio} type="audio/mpeg" />
            Your browser does not support audio playback.
          </audio>
        </div>
      )}

      {/* Single / Multiple Images */}
      {allImages.length > 0 && (
        <div
          className={`w-full max-w-6xl grid gap-4 items-center justify-center ${
            allImages.length === 1
              ? "grid-cols-1"
              : allImages.length === 2
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-2 md:grid-cols-3"
          }`}
        >
          {allImages.map((src, index) => (
            <div
              key={index}
              className="flex justify-center items-center bg-zinc-950/80 rounded-2xl border-2 border-zinc-700 p-2 shadow-xl overflow-hidden"
            >
              <img
                src={src}
                alt={`Media clue ${index + 1}`}
                className="max-h-[48vh] w-full object-contain rounded-lg"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}