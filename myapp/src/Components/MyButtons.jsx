import React from 'react'
import './style.css'

const MyButtons = ({text,color,ved, handleClick}) => {

    // const MyButton = ({text, color, ved}) => {
    //     const handleClick = () => {
    //         alert("Hello");
    //     }
    // }
  
  return (
    <>
    
    <button style={{backgroundColor:color,float:ved}} onClick={handleClick}>{text}</button>

    {/* <button onClick={handleClick}>Save</button> */}

    </>
  )
}

export default MyButtons
