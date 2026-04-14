import React, { useCallback, useState } from 'react'
import Child from './Child'

const CallBack = () => {
    const [count, setCount] = useState(0)

    const handleClick = useCallback(() => { // poore function ko memoise karta hai
        alert("Click")
    },[])
  return (
    <>
    
    <h2>{count}</h2>
     <button onClick={() => setCount(count+1)}>+</button>
     <Child ved={handleClick} count = {count} />
    
    </>
  )
}

export default CallBack
