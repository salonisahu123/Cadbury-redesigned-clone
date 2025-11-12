import React from 'react'

const Video = () => {
  return (
    <div className='relative w-full h-[90%] overflow-hidden'>
        <video muted autoPlay loop 
        src="videoChoco.mp4"
        className="w-full h-full object-cover" >
        </video> 
         </div>
  )
}

export default Video