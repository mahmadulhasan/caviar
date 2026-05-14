import React from 'react'

const Hero = () => {
  return (
    <section id='hero' className='h-screen w-full relative flex flex-col gap-3 justify-center lg:px-20  lg:py-10'>

      <video src="/herovid.mp4" autoPlay muted className="absolute inset-0 w-full h-full object-cover z-1"></video>

      <p className="text-sm text-white max-w-80 z-5">ceptional caviar, sourced with care and presented with intention — created for innovative restaurants, meaningful gatherings, and unforgettable moments.</p>

      <button className="group relative flex items-center gap-2 text-white border-b w-35 text-lg overflow-hidden z-5">

        

        {/* Text */}
        <span className="transition-transform duration-300 group-hover:translate-x-10 group-hover:text-black z-6">
          Shop Caviar 
        </span>
        {/* Text */}
        <span className="absolute  -left-10 transition-transform duration-300 group-hover:translate-x-12 text-black z-6">
          →
        </span>
        {/* Text */}
        <span className="absolute  right-0 transition-transform duration-300 group-hover:translate-x-10">
          → 
        </span>
        {/* Text */}
        <span className="absolute h-full w-35 bg-white -left-35 transition-transform duration-300 group-hover:translate-x-35">
          
        </span>




      </button>



    </section>
  )
}

export default Hero
