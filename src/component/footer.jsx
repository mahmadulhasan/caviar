import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React from 'react'

gsap.registerPlugin(ScrollTrigger)

const Footer = () => {

    useGSAP(() => {

        // BIG TEXT SCROLL
        gsap.to('#footer-boldtext', {
            y: 200,
            ease: "none",
            scrollTrigger: {
                trigger: '#footer',
                start: 'top 80%',
                end: 'top 0%',
                scrub: 1,
            }
        })

        // BOTTOM SECTION POP UP
        gsap.from('#footer-bottom', {
            y: 200,
            opacity: 0,
            ease: "power3.out",
            scrollTrigger: {
                trigger: '#footer',
                start: 'top 100%',
                end: 'bottom 0%',
                scrub: 1,
            }
        })

    })

    return (
        <div
            id='footer'
            className='relative h-[200vh] w-full bg-[url("/footer.webp")] bg-cover bg-center px-20 py-20 overflow-hidden z-997'
        >

            {/* BIG TEXT */}
            <span
                id='footer-boldtext'
                className="block max-w-[600px] text-5xl font-semibold text-white leading-tight"
            >
                Not Just Caviar, <br /> A Modern Ritual.
            </span>

            {/* RIGHT CONTENT */}
            <div className="w-full flex flex-col gap-5 items-end mt-20">
                <span className="text-md text-gray-400">Join The List</span>

                <p className="text-sm text-gray-200 max-w-[480px] w-full leading-tight text-right">
                    Become a member of Casper’s Caviar to get exclusive content and first look at new arrivals.
                </p>

                <div className="max-w-[480px] w-full border-b border-gray-400 py-2 text-gray-300 text-lg flex items-center justify-between">
                    <span>EMAIL</span>
                    <span>→</span>
                </div>
            </div>

            {/* BOTTOM SECTION */}
            <div
                id="footer-bottom"
                className="absolute  bottom-5 left-0 px-20 w-full flex flex-col gap-[40px] z-50"
            >

                <div className="w-full flex justify-between items-start">

                    <p className="text-sm text-gray-200 max-w-[480px] leading-tight">
                        Premium-grade caviar, thoughtfully sourced from pristine waters around the world and presented with intention — crafted to bring people together through exceptional flavor, texture, and shared moments.
                    </p>

                    <div className="flex gap-16 text-white">

                        <div className="flex flex-col gap-2">
                            <span className="text-lg font-semibold text-gray-300">INFORMATIONS</span>
                            <span>About</span>
                            <span>Contact</span>
                            <span>FAQ</span>
                        </div>

                        <div className="flex flex-col gap-2">
                            <span className="text-lg font-semibold text-gray-300">SHOP</span>
                            <span>Product 1</span>
                            <span>Product 2</span>
                            <span>Product 3</span>
                        </div>

                    </div>
                </div>

                {/* BOTTOM BAR */}
                <div className="w-full flex items-center justify-between text-gray-300 text-sm pt-5 border-t border-gray-600">
                    <span>Mahmadul Hasan © 2026</span>
                    <span>Instagram</span>
                    <span>Credits</span>
                </div>

            </div>

        </div>
    )
}

export default Footer