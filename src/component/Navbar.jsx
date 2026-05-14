import React from 'react'

const Navbar = () => {
  return (
    <section className='fixed top-0 left-0 w-full flex items-center justify-between px-10 py-2 text-xs text-gray-300 z-[999]'>

        <div className="flex gap-3">
            <span className="mix-blend-difference">Shop</span>
            <span className="mix-blend-difference">About</span>
            <span className="mix-blend-difference">Sourcing</span>
        </div>

        <div className="flex gap-3">
            <span className="mix-blend-difference">Contact</span>
            <span className="mix-blend-difference">Cart</span>
        </div>

    </section>
  )
}

export default Navbar