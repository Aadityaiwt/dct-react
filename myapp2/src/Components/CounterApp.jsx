import React, { useEffect, useState } from 'react'
import '../App.css'
const CounterApp = () => {

    let [a, setA] = useState(0)

    const handleDecrement = () => {
        setA(a-1)
    }

    const handleIncrement = () => {
        setA(a+1)
    }


    let [name, setName] = useState("Aditya")
    
    // useEffect(function, dependencyArray)
    
    useEffect(()=> {
        setName("Ved")
    },[])

  return (
    <>
    <h1>Hello {name}</h1>
    <div className="outer">
        <div className="count">Count : {a}</div>
        <div className="btns">
            <button onClick={handleDecrement}>Decrement</button>
            <button onClick={handleIncrement}>Increment</button>
        </div>
    </div>
    </>
  )
}

export default CounterApp
