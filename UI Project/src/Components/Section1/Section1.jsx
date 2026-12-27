import React from 'react'
import Navbar from './Navbar'
import Center from './Center'

const Section1 = (props) => {
  return (
    <div className='w-full h-dvh '>
      <Navbar />
      <Center cards = {props.cards}/>
    </div>
  )
}

export default Section1