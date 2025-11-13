import React from "react";
import ImageScroll from "./ImageScroll";
import AnimationVideo from "./AnimationVideo";
import CadburyStories from "./CadburyStories";

const TwirlWhite = () => {
  return (
    <div className="w-full">
      {/* Main Section */}
      <div
        className="w-full min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-10 gap-10"
      >
        {/* Left Side */}
        <div className="h-auto md:h-[70vh] w-full md:w-[50vw] flex flex-col md:flex-row items-center justify-center gap-6">
          {/* Video Section */}
          <div className="w-[80%] md:w-[40%]">
            <video
              muted
              autoPlay
              loop
              src="video2.mp4"
              className="h-[260px] md:h-full w-full object-cover drop-shadow-xl rounded-2xl"
            ></video>
          </div>

          {/* Image Section */}
          <div className="w-[60%] flex items-center justify-center">
            <img
              className="mt-6 md:mt-0 md:rotate-45 w-[200px] md:w-[350px]"
              src="twirl.png"
              alt="Twirl Chocolate"
            />
          </div>
        </div>

        {/* Right Side Text */}
        <div className="max-w-xl text-purple-800 text-center md:text-left">
          <p className="tracking-[4px] font-bold text-sm border-b-2 border-purple-800 w-fit mx-auto md:mx-0 pb-1">
            LIMITED EDITION
          </p>

          <h1 className="text-3xl md:text-5xl font-extrabold mt-4 leading-tight uppercase">
            Cadbury <br className="hidden md:block" /> Twirl White <br className="hidden md:block" /> Dipped
          </h1>

          <div className="h-1 w-20 bg-gradient-to-r from-yellow-300 to-yellow-400 my-4 mx-auto md:mx-0 rounded-full"></div>

          <p className="text-base md:text-lg text-purple-900 leading-relaxed px-2 md:px-0">
            Enjoy a limited-edition twist on a classic with the Cadbury
            Twirl White Dipped Chocolate Bar, 43g.
          </p>

          <button className="mt-8 bg-purple-800 text-white font-semibold px-8 md:px-10 py-3 md:py-4 rounded-full shadow-lg hover:bg-purple-900 transition-all duration-300">
            DISCOVER MORE
          </button>
        </div>
      </div>

      {/* Extra Components */}
      <ImageScroll />
      <AnimationVideo />
      <CadburyStories />
    </div>
  );
};

export default TwirlWhite;
