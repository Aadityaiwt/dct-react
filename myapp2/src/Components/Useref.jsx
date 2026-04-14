import React, { useRef, useState } from 'react'

const Useref = () => {

    const inputRef = useRef()

    const handleClick = () => {

        inputRef.current.value = "Hello"
        inputRef.current.focus()
    }

  return (
    <>

    <input type="text" ref={inputRef}/> <br /> <br />
    <button onClick={handleClick}>Focus</button>

    </>
  )
}

export default Useref
