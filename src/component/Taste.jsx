import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React from 'react'

gsap.registerPlugin(ScrollTrigger)

const Taste = () => {

    useGSAP(() => {

        // LEFT TEXT PARALLAX
        // gsap.to('#left-section', {
        //     y: '70vh',
        //     ease: 'none',
        //     scrollTrigger: {
        //         trigger: '#tastesec',
        //         start: 'top top',
        //         end: 'bottom bottom',
        //         scrub: 1,
        //     }
        // })

        // VIDEO PIN + MOVE
        ScrollTrigger.create({
            trigger: '#tastesec',
            start: 'top top',
            end: 'bottom bottom',
            pin: '#tastevideo',
            scrub: 1,
        })

        // gsap.to('#tastevideo', {
        //     y: 100,
        //     ease: 'none',
        //     scrollTrigger: {
        //         trigger: '#tastesec',
        //         start: 'top top',
        //         end: 'bottom bottom',
        //         scrub: 1,
        //     }
        // })

    })

    return (
        <div id='tastesec' className='h-[100vh] w-full flex pt-20'>

            {/* LEFT */}
            <div className="w-1/2 h-screen relative  flex items-center justify-center">
                <div id='left-section' className=" flex flex-col gap-5 top-[50px]">

                    <div className="flex flex-col leading-tight items-center">
                        <span className="text-8xl aref">Where Taste</span>
                        <span className="text-6xl ballet">Meets Culture</span>
                    </div>

                    <p className="max-w-[400px] leading-tight text-justify">
                        Exceptional caviar begins with purity, balance, and flavor, which is why we source globally from regions known for pristine waters and responsible practices.
                    </p>

                    {/* BUTTON */}
                    <button className="group relative flex items-center gap-2 text-[#222] border-b w-[140px] text-lg overflow-hidden">

                        <span className="transition-all duration-300 group-hover:translate-x-10 group-hover:text-white z-10">
                            Sourcing
                        </span>

                        <span className="absolute -left-10 transition-all duration-300 group-hover:translate-x-12 text-white z-10">
                            →
                        </span>

                        <span className="absolute right-0 transition-all duration-300 group-hover:translate-x-10">
                            →
                        </span>

                        <span className="absolute h-full w-full bg-[#333] -left-full transition-all duration-300 group-hover:left-0"></span>

                    </button>

                </div>
            </div>

            {/* RIGHT VIDEO */}
            <div className="w-1/2 relative h-screen overflow-hidden">
                <video
                    id='tastevideo'
                    src="/taste.mp4"
                    autoPlay
                    loop
                    muted
                    className="absolute inset-0 w-full h-full object-cover"
                />
            </div>

        </div>
    )
}

export default Taste