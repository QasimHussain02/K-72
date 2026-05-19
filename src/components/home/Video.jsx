const Video = () => {
  return (
    <div className="h-full w-full">
      <video
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        src="https://download-video-ak.vimeocdn.com/v3-1/playback/36bc59b8-6671-4358-abc2-15555fc6ae59/69496b2d?__token__=st=1779211968~exp=1779215568~acl=%2Fv3-1%2Fplayback%2F36bc59b8-6671-4358-abc2-15555fc6ae59%2F69496b2d%2A~hmac=9ddc22adb56999078cdc2bd919985860997914201c37e17e975fb5b44af44a28&r=dXMtZWFzdDE%3D"
      ></video>
    </div>
  );
};

export default Video;
