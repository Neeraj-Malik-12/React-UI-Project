import React from 'react'
import Section1 from './Components/Section1/Section1'
import Section2 from './Components/Section2/Section2'

const cards = [
  {
    index : '',
    img : 'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
    intro : 'Hello , how are you , this is my first dedicated application fully createed using react component based architecture without any AI help.', 
    tag : 'Satisfied'
  }, 
  
  {
    index : '',
    img : 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
    intro : `Right now, I'm learning to write code myself in React and then after this for backend to make mylself a full fledged fullstack developer.`, 
    tag : 'Underserved'
  }, 
  
  {
    index : '',
    img : 'https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
    intro : `By doing this , I would be a good developer, And I  won't stop here then , If money comes , that would be the most effective motivation adn I would tend myself to learn more new things`, 
    tag : 'Amul Macho'
  },

  {
    index : '',
    img : 'https://plus.unsplash.com/premium_photo-1663047305318-c6debe9f633c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
    intro : `And I'll become a complete package in myself. Meet you in future buddy, I know you are a hustler, Keep hustling.`, 
    tag : 'Pehen ke Nacho'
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