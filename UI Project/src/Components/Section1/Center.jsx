import React from 'react'
import LeftSection from './LeftSection'
import RightSection from './RightSection'

const Center = (props) => {
  return (
    <div id='center' className=' flex p-10 gap-20 h-165 '>
        <LeftSection />
        <RightSection cards = {props.cards}/>
    </div>
  )
}

export default Center