import React from 'react'

const Card = (props) => {
  return (
    <div id='card' className= 'flex flex-col w-70 shrink-0 overflow-hidden rounded-4xl relative h-full'>

        <img className='h-full w-full object-cover bg-black/20' src={props.img} alt='image'/>

        <div className="absolute inset-0 bg-black/30" />

        <div id="imgtext" className='absolute flex flex-col inset-4 justify-between'>
            <h3 className='p-2 bg-white rounded-4xl h-10 w-10 text-black flex justify-center font-bold text-xl items-center'>{props.idx + 1}</h3>

            <div id="bottomText" className='text-white font-mono'>
                <p className='mb-4 pl-2 bg-black/40 rounded-3xl p-2'>{props.intro}</p>

                <div id="bottom" className='flex p-4 justify-between'>
                    <h2 className='bg-blue-700 p-2 rounded-4xl flex justify-center items-center'>{props.tag}</h2>
                    <button className='bg-blue-600 rounded-4xl w-10 text-4xl flex justify-center items-center cursor-pointer'>
                        <i className="ri-arrow-right-circle-fill"></i>
                    </button>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Card