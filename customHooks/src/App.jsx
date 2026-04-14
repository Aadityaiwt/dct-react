import React from 'react'
import useCounter from './Hooks/useCounter'
import ApiFetch from './ApiFetch'
import FetchAxios from './FetchAxios'

const App = () => {
  const {count, increment, decrement} = useCounter()
  return (
    <>
    <h2>{count}</h2>
    
    <button onClick={increment}>+</button> <br /> <br />
    
    <button onClick={decrement}>-</button>

    {/* <ApiFetch /> */}
    <FetchAxios />
    
    </>
  )
}

export default App
