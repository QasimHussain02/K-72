import { Link } from "react-router";

const BottomText = () => {
  return (
    <div className="flex gap-3 uppercase font-[font2]">
      <Link
        to={"/work"}
        className="text-[7vw] border-4 border-white rounded-full px-5 pt-7 pb-1 hover:border-[#D3FD50] hover:text-[#D3FD50] leading-[4vw]"
      >
        Work
      </Link>
      <Link
        to={"/agency"}
        className="text-[7vw] border-4 border-white rounded-full px-5 pt-7 pb-1 hover:border-[#D3FD50] hover:text-[#D3FD50] leading-[4vw]"
      >
        Agency
      </Link>
    </div>
  );
};

export default BottomText;
