import React from 'react'
import Hero from './component/Hero'
import Shop from './component/Shop'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Taste from './component/Taste'
import Footer from './component/footer'
import Navbar from './component/Navbar'

gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(SplitText)

const App = () => {

  useGSAP(()=>{
      gsap.to('#logo-text',{
        fontSize: '25px',
        top: '20px',
        scrollTrigger:{
          trigger: '#hero',
          start: 'top top',
          end: 'bottom 0',
          scrub:true,
        }
      })
  })

  return (
    <div className='w-full relative overflow-x-hidden'>

      <p id='logo-text' className="fixed left-1/2 -translate-x-1/2 top-1/4 flex flex-col items-center text-white mix-blend-difference text-8xl z-999">
        <span className="aref  font-700 ">CASPAR'S</span>
        <span className="ballet ">Caviar</span>
      </p>

      <Navbar />

      <Hero />
      <Shop />
      <Taste />
      <Footer />

    </div>
  )
}

export default App
