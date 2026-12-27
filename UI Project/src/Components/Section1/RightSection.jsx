import React from 'react'
import Card from './Card'

const RightSection = (props) => {
  return (
    <div id = 'rightSection' className=' w-3/4 flex gap-10 justify-between p-2 overflow-x-auto rounded-4xl'>
      <div id='cardTrack' className='flex shrink-0 gap-10 pr-10'>
      {[...props.cards, ...props.cards].map(function(elem, idx){
        return <Card key = {idx} idx = {idx%props.cards.length} img = {elem.img} intro = {elem.intro} tag = {elem.tag}/>
      })}
      
      </div>
    </div>
  )
}

export default RightSection