import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between px-15 py-5'>
        <button className='bg-black text-white px-4 py-2 rounded-4xl uppercase font-bold font-serif border-none'>
            Target Audience
        </button>

        <h3 className='text-black px-4 py-2 rounded-4xl uppercase font-bold font-serif' >Digital Banking Platform</h3>
    </div>
  )
}

export default Navbar