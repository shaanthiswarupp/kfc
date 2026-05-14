import React from 'react'
import "./App.css"

import {createBrowserRouter ,RouterProvider } from 'react-dom'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'

const App = () => {
  
  return (
    <div>
      <Navbar/>
      <Hero/>
    </div>
  )
}

export default App