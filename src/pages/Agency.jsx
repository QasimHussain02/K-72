import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

const Agency = () => {
  const imageContainer = useRef(null);
  const imagediv = useRef(null);
  const imageArray = [
    "/agency/person1.jpg",
    "/agency/person2.jpg",
    "/agency/person3.jpg",
    "/agency/person4.jpg",
    "/agency/person5.jpg",
    "/agency/person6.jpg",
    "/agency/person7.jpg",
    "/agency/person8.jpg",
  ];
  gsap.registerPlugin(ScrollTrigger);
  useGSAP(() => {
    gsap.to(imageContainer.current, {
      scrollTrigger: {
        trigger: imageContainer.current,
        start: "top 19%",
        end: "top -216%",
        pin: true,
        onUpdate: (elem) => {
          const index = Math.floor(elem.progress * imageArray.length);
          if (index < imageArray.length) {
            imagediv.current.src = imageArray[index];
          } else {
            imagediv.current.src = imageArray[index - 1];
          }
        },
      },
    });
  });
  return (
    <>
      <div className="section1">
        <div
          ref={imageContainer}
          className="h-[20vw] w-[14.8vw] absolute top-[19vh] left-[30vw] overflow-hidden rounded-3xl bg-red-500"
        >
          <img
            ref={imagediv}
            className="h-full w-full object-cover"
            src="/agency/person1.jpg"
            alt=""
          />
        </div>
        <div className=" relative text-[20vw] font-[font2] text-center leading-[17vw] pt-[56vh]">
          SEVEN7Y TWO
        </div>
        <div className="relative pl-[40%] pr-4 pt-5">
          <p className="text-[5vw] font-[font2] leading-[4vw] text-left">
            &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; We’re inquisitive
            and open-minded, and we make sure creativity crowds out ego from
            every corner. A brand is a living thing, with values, a personality
            and a story. If we ignore that, we can achieve short-term success,
            but not influence that goes the distance. We bring that perspective
            to every brand story we help tell.
          </p>
        </div>
      </div>
      <div className="section2 h-screen"></div>
    </>
  );
};

export default Agency;
