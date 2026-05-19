import Video from "./Video";

const HeroText = () => {
  return (
    <div className="text-[9.5vw] leading-[9vw] uppercase text-center pt-4">
      <div>The spark for</div>{" "}
      <div className="flex gap-2">
        {" "}
        <div>all</div>{" "}
        <div className="h-[7vw] w-[16vw] rounded-full overflow-hidden">
          <Video />
        </div>{" "}
        <div>things</div>
      </div>{" "}
      <div>creative</div>
    </div>
  );
};

export default HeroText;
