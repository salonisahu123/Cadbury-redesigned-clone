import React from 'react'

const AnimationVideo = () => {
  return (
   <div className="relative min-h-screen w-full overflow-hidden">
  
  {/* Background Video */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute top-0 left-0 w-full h-screen object-cover"
  >
    <source src="heartVideo.mp4" type="video3/mp4" />
  </video>

  {/* Dark Overlay to keep text readable */}
  <div className="absolute top-10 left-0 w-full h-full bg-black/40"></div>

  {/* Content Goes Here */}
  <div className="relative z-10 flex flex-col items-center justify-center text-center text-white px-8 mt-72">
    <h1 className="text-6xl font-bold mb-4">CADBURY BOURNVILLE</h1>
    <p className="max-w-2xl text-lg opacity-90">
      Treat yourself to the richness of dark chocolate, crafted to perfection.
    </p>

    <button className="mt-8 bg-yellow-200 text-purple-900 font-semibold px-10 py-4 rounded-full shadow-md hover:shadow-lg transition-all duration-200">
      SIGN UP
    </button>

    <img className='absolute h-90 left-35 '
     src="https://images.ctfassets.net/pmzhtobns06n/2zucab1BXSMzhuMBP3YFO7/97032ff8653740eaca7d96438a175133/CDM_Logo_Plain_Chunk1.png?fm=webp&q=80" alt="" />

    <img className='absolute h-30 right-35 top-56 '
     src="chocolate.png" alt="" />


  </div>
  
  

</div>
  )
}

export default AnimationVideo