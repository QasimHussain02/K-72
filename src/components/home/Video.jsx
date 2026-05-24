const Video = () => {
  return (
    <div className="h-full w-full">
      <video
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        src="/HomeVideo.mp4"
      ></video>
    </div>
  );
};

export default Video;
