import React from 'react'
import LeftSection from './LeftSection'
import RightSection from './RightSection'

const Center = () => {
  return (
    <div  className='flex p-10 gap-20'>
        <LeftSection />
        <RightSection />
    </div>
  )
}

export default Center