import React, { useState } from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Myform1 from './Myform1'
import Myform2 from './Myform2'
import Home from './Home'

const App = () => {
  return (
    <>
    
      <Router>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/myform1' element={<Myform1/>}/>
          <Route path='/myform2' element={<Myform2/>}/>
        </Routes>
      </Router>
    
    
    </>
  )
}

export default App
