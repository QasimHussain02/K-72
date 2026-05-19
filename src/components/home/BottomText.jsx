import { Link } from "react-router";

const BottomText = () => {
  return (
    <div className="flex gap-3 uppercase font-[font2]">
      <Link className="text-[7vw] border-4 border-white rounded-full px-5 pt-3 leading-[6.5vw]">
        Work
      </Link>
      <Link className="text-[7vw] border-4 border-white rounded-full px-5 pt-3 leading-[6.5vw]">
        Agency
      </Link>
    </div>
  );
};

export default BottomText;
