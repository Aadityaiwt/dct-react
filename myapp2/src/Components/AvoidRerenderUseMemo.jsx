import React, { useMemo, useState } from 'react'


    const AvoidRerenderUseMemo = () => {
        const [count, setCount] = useState(0)
        const [text, setText] = useState('')

        const demo = (num) => {
            console.log('render');
            return num
        }
    // const r = demo(count)
    const r = useMemo(()=>demo(count), [count])

  return (
    <>
    
        <h2>{r}</h2>

        <button onClick={()=>setCount(count+1)}>+</button> <br /> <br />
        <input type="text" onChange={(e) => setText(e.target.value)} />
    
    </>
  )
}

export default AvoidRerenderUseMemo
