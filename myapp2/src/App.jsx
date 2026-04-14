import React, { useState } from 'react'
import CounterApp from './Components/CounterApp';
import Useref from './Components/Useref';
import AvoidRerenderUseMemo from './Components/AvoidRerenderUseMemo';
import CallBack from './Components/CallBack';
import Count from './Components/Count';

const App = () => {



  return (
    <>

    <h1>UseSate</h1>
    <Count />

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
