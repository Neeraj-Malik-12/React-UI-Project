import React from 'react'

const Card = () => {
  return (
    <div className='bg-amber-400 flex flex-col w-70 shrink-0 overflow-hidden rounded-4xl relative h-full'>

        <img className='h-full w-full object-cover' src='https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' alt='image'/>

        <div id="imgtext" className='absolute flex flex-col inset-4 justify-between'>
            <h3 className='p-2 bg-white rounded-4xl h-10 w-10 text-black flex justify-center font-bold text-xl items-center'>1</h3>

            <div id="bottomText" className='text-white font-mono'>
                <p className='mb-4 pl-2 bg-black/40 rounded-3xl p-2'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium officia nobis aliquam  eaque quidem sequi.</p>

                <div id="bottom" className='flex p-4 justify-between'>
                    <h2 className='bg-blue-700 p-2 rounded-4xl w-25 flex justify-center items-center'>Tagname</h2>
                    <button className='bg-blue-600 rounded-4xl w-10 text-4xl flex justify-center items-center'>
                        <i className="ri-arrow-right-circle-fill"></i>
                    </button>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Card