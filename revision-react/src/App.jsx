import React from 'react'
import MyButtons from './MyButtons'

const App = () => {
  const handleClick=()=>{
    alert("Click")
  }
  const handleSave=()=> {
    alert("Save")
  }
  return (
    <>
    
    <MyButtons aditya="Click" demo={handleClick}/>
    <MyButtons aditya="Click" demo={handleClick}/>
    <MyButtons aditya="More"/>
    
    </>
  )
}

export default App
