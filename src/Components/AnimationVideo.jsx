import React from "react";

const AnimationVideo = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
            {/* 🎬 Background Video */}
            <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="video3.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {/* 🌑 Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-red/50"></div>

      {/* ✨ Foreground Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center text-white px-6 sm:px-10 py-20 md:py-40 space-y-6 mt-25 ">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight ">
          CADBURY BOURNVILLE
        </h1>

        <p className="max-w-2xl text-base sm:text-lg opacity-90">
          Treat yourself to the richness of dark chocolate, crafted to
          perfection.
        </p>

        <button className="mt-4 sm:mt-8 bg-yellow-200 text-purple-900 font-semibold px-8 sm:px-10 py-3 sm:py-4 rounded-full shadow-md hover:shadow-lg transition-all duration-200">
          SIGN UP
        </button>

        {/* 🍫 Decorative Images */}
        <img
          className="absolute bottom-30 left-4 sm:left-40 w-24 sm:w-32 md:w-60 opacity-80 hover:opacity-100 transition-all duration-300"
          src="https://images.ctfassets.net/pmzhtobns06n/2zucab1BXSMzhuMBP3YFO7/97032ff8653740eaca7d96438a175133/CDM_Logo_Plain_Chunk1.png?fm=webp&q=80"
          alt="Cadbury Logo"
        />

        <img
          className="absolute top-100 right-6 sm:right-14 w-28 sm:w-36 md:w-44 opacity-80 hover:opacity-100 transition-all duration-300"
          src="chocolate.png"
          alt="Chocolate Bar"
        />
      </div>
    </div>
  );
};

export default AnimationVideo;
