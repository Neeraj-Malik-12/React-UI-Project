import React from 'react'
import TextSection from './TextSection'
import Arrow from './Arrow'

const LeftSection = () => {
  return (
    <div className= 'w-1/4  flex flex-col justify-between'>
        <TextSection />
        <Arrow />
    </div>
  )
}

export default LeftSection