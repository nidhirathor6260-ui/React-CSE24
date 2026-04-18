import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Student from './components/Student.jsx'

function App() {
  
  return (
    <>
      <h1 className='heading'>Sudent Information</h1>
      <Student name={'Jitendra'} course={'Computer Science'} marks={80}/>
      <Student name={'Nidhi'} course={'Information Technology'} marks={90}/>
      <Student name={'Nisha'} course={'Electornics'} marks={75}/>
      
    </>
  )
}



export default App
