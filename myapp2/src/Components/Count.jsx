import React, { useState } from 'react'

const Count = () => {

    // variables
      let a = 3;
      console.log(a);
    
      let name = "Aditya";
      name = "Sanjay"
      
      // State
      // const [lead, setLead] = useState()
      // keyword [variable, setVariable] = stateFunction()
    
      const [val, setVal] = useState(0)

  return (
    <>
    
    <h2>My name is {name} Roll number  is {a}</h2>
    <h2>Hello Dear, {val}</h2>
    <button onClick={() => setVal(val + 1)}>Click</button>
    
    </>
  )
}

export default Count
