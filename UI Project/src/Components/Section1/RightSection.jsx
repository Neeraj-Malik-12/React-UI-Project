import React from 'react'
import Card from './Card'

const RightSection = (props) => {
  return (
    <div className=' w-3/4 flex gap-10 justify-between p-2 overflow-x-auto rounded-4xl'>
      {props.cards.map(function(elem){
        return <Card />
      })}
      
      
    </div>
  )
}

export default RightSection