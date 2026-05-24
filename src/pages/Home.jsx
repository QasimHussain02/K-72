import BottomText from "../components/home/BottomText";
import HeroText from "../components/home/HeroText";
import Video from "../components/home/Video";

const Home = () => {
  return (
    <>
      <div className="h-screen w-screen fixed">
        <Video />
      </div>
      <div className="h-screen w-screen flex flex-col overflow-hidden pb-5 justify-between items-center relative text-white font-[font1]">
        <HeroText />
        <BottomText />
      </div>
    </>
  );
};

export default Home;
