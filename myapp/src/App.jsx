import React from 'react'
import MyButtons from './Components/MyButtons'
import Home from './Components/Home'

const App = () => {
  const handleClick=(msg)=>{
    alert(msg)
  }

  return (
    <>
  
    <h1>This is Mybutton Component</h1>

    {/* <MyButton />
    <MyButton />
    <MyButton /> */}


    <MyButtons text="Click 1" color='green' handleClick={() => handleClick("Click First button")}/>
    <MyButtons text="Click 2" color='blue' handleClick={() => handleClick("Click Second button")}/>
    <Home />
    <MyButtons text="Click 3" color='yellow' ved="right" handleClick={() => handleClick("Click Second button")}/>
    
    </>
  )
}

export default App
