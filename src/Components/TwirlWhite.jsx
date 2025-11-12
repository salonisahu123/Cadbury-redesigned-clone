import { div } from 'framer-motion/client'
import React from 'react'
import ImageScroll from './ImageScroll';
import AnimationVideo from './AnimationVideo';
import CadburyStories from './CadburyStories';



const TwirlWhite = () => {
   return (
    <div>
    <div
      className="w-full min-h-screen flex items-center justify-between px-20 py-10"

    >
      {/* Left Side */}
      <div className="max-w-xl">
        <div className='absolute ml-96 rotate-45 mt-30 '>
          <img
          src='twirl.png'
          
        />
        </div>
        <video muted autoPlay loop 
        src="shortChoco.mp4"
        className=" h-[520px] object-cover w-[420px] drop-shadow-xl rounded-2xl" >
        </video> 
        
      </div>

      {/* Right Side Text */}
      <div className="max-w-xl text-purple-800">
        <p className="tracking-[4px] font-bold text-sm border-b-2 border-purple-800 w-fit pb-1">
          LIMITED EDITION
        </p>

        <h1 className="text-5xl font-extrabold mt-4 leading-tight uppercase">
          Cadbury <br /> Twirl White <br /> Dipped
        </h1>

        <div className="h-1 w-20 bg-gradient-to-r from-yellow-300 to-yellow-400 my-4 rounded-full"></div>

        <p className="text-lg text-purple-900 leading-relaxed">
          Enjoy a limited-edition twist on a classic with the Cadbury
          Twirl White Dipped Chocolate Bar, 43g.
        </p>

        <button className="mt-8 bg-purple-800 text-white font-semibold px-10 py-4 rounded-full shadow-lg hover:bg-purple-900 transition-all duration-300">
          DISCOVER MORE
        </button>
        
      </div>

    </div>
    <ImageScroll/>
    <AnimationVideo/>
    <CadburyStories/>
          

    </div>
  );
}

export default TwirlWhite