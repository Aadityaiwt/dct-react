import React, { useState } from 'react'
import CounterApp from './Components/CounterApp';
import Useref from './Components/Useref';
import AvoidRerenderUseMemo from './Components/AvoidRerenderUseMemo';
import CallBack from './Components/CallBack';

const App = () => {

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

    <h1>Use State</h1>
    
    <h1>My name is {name} Roll number  is {a}</h1>
    <h1>Hello Dear, {val}</h1>
    <button onClick={() => setVal(val + 1)}>Click</button>

    <h1>UseEffect</h1>
    <CounterApp />

    <h1>UseRef</h1>
    <Useref />

    <h1>UseMemo</h1>
    <AvoidRerenderUseMemo />

    <h1>CallBack</h1>
    <CallBack />

    </>
  )
}

export default App
