import React from 'react'
import Section1 from './Components/Section1/Section1'
import Section2 from './Components/Section2/Section2'

const cards = [
  {
    index : '',
    img : 'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
    intro : '', 
    tag : ''
  }, 
  
  {
    index : '',
    img : 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
    intro : '', 
    tag : ''
  }, 
  
  {
    index : '',
    img : 'https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
    intro : '', 
    tag : ''
  },

  {
    index : '',
    img : 'https://plus.unsplash.com/premium_photo-1663047305318-c6debe9f633c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
    intro : '', 
    tag : ''
  }
]

const App = () => {
  return (
    <div>
      <Section1 cards = {cards}/>
      <Section2 />
    </div>
  )
}

export default App 