import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React from 'react'

const Shop = () => {

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        ScrollTrigger.create({
            trigger: "#shopsec",
            start: "top top",
            end: "bottom bottom",
            pin: "#middle-card",
            scrub: true,
        });

        ['1', '2', '3'].forEach((i) => {
            gsap.to(`#img-${i}`, {
                y: 100,
                ease: "none",
                scrollTrigger: {
                    trigger: `#card-${i}`,
                    start: 'top 30%',
                    end: 'bottom 20%',
                    scrub: true,
                }
            });

            gsap.to(`#dish-img-${i}`, {
                y: 100,
                ease: "none",
                scrollTrigger: {
                    trigger: `#dish-card-${i}`,
                    start: 'top 30%',
                    end: 'bottom 20%',
                    scrub: true,
                }
            });
        });
    });

    return (
        <section id='shopsec' className='w-full flex flex-col items-center min-h-[264vh]'>

            <div className="w-full max-w-[1600px] flex gap-5">

                {/* LEFT SIDE */}
                <div id="left-col" className="w-1/3 flex flex-col gap-5 mt-40">

                    <div id="card-1" className="relative flex items-center justify-center min-h-[calc(100dvh-200px)] bg-[url('/cardbg.webp')] bg-cover group overflow-hidden">
                        <img id="img-1" src="/flavor1t.webp" className="absolute w-full transition-all duration-300 group-hover:opacity-0 group-hover:scale-105" />
                        <img id="img-1" src="/flavor1.webp" className="absolute w-full opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105" />
                    </div>

                    <div id="card-2" className="relative flex items-center justify-center min-h-[calc(100dvh-200px)] bg-[url('/cardbg.webp')] bg-cover group overflow-hidden">
                        <img id="img-2" src="/flavor2t.webp" className="absolute w-full transition-all duration-300 group-hover:opacity-0 group-hover:scale-105" />
                        <img id="img-2" src="/flavor2.webp" className="absolute w-full opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105" />
                    </div>

                    <div id="card-3" className="relative flex items-center justify-center min-h-[calc(100dvh-200px)] bg-[url('/cardbg.webp')] bg-cover group overflow-hidden">
                        <img id="img-3" src="/flavor3t.webp" className="absolute w-full transition-all duration-300 group-hover:opacity-0 group-hover:scale-105" />
                        <img id="img-3" src="/flavor3.webp" className="absolute w-full opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105" />
                    </div>

                </div>

                {/* MIDDLE (PINNED) */}
                <div className="w-1/3 flex justify-center">
                    <div id='middle-card' className="w-full flex flex-col gap-5 items-center">

                        <span className="pt-20 text-6xl font-medium uppercase">
                            Shop Caviar
                        </span>

                        <div className="group flex flex-col items-center justify-between p-6 border border-dotted border-gray-500 min-h-[calc(100dvh-200px)] w-full transition-all duration-300 hover:bg-[#111]/95">

                            {/* Top */}
                            <span className="border rounded-full px-5 py-1 transition-all duration-300 group-hover:border-white group-hover:text-white">
                                INDIA
                            </span>

                            {/* Middle */}
                            <div className="flex flex-col gap-1 items-center">
                                <span className="text-xl font-semibold transition-all duration-300 group-hover:text-white group-hover:translate-y-1">
                                    WHITE STURGEON
                                </span>
                                <span className="transition-all duration-300 group-hover:text-gray-300">
                                    Start at ₹1500
                                </span>
                            </div>

                            {/* Bottom */}
                            <span className="text-xs text-gray-700 transition-all duration-300 group-hover:text-gray-400">
                                Silky, Clean and quite Luxurious
                            </span>

                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div id="right-col" className="w-1/3 flex flex-col gap-5 mt-40">

                    <div id="dish-card-1" className="flex items-center justify-center min-h-[calc(100dvh-200px)] bg-[url('/cardbg.webp')] bg-cover">
                        <img id="dish-img-1" src="/dish1.png" className="w-full" />
                    </div>

                    <div id="dish-card-2" className="flex items-center justify-center min-h-[calc(100dvh-200px)] bg-[url('/cardbg.webp')] bg-cover">
                        <img id="dish-img-2" src="/dish2.png" className="w-full" />
                    </div>

                    <div id="dish-card-3" className="flex items-center justify-center min-h-[calc(100dvh-200px)] bg-[url('/cardbg.webp')] bg-cover">
                        <img id="dish-img-3" src="/dish3.png" className="w-full" />
                    </div>

                </div>

            </div>

        </section>
    )
}

export default Shop