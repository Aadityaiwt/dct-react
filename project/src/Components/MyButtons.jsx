import React, { useState } from 'react'

const MyButtons = ({text, handleClick,style}) => {
    const [hover, setHover] = useState(false)

    const buttonStyle = {
        padding: "10px 20px",
        border: style.border,
        fontSize: "19px",
        cursor: "pointer",
        borderRadius: "8px",
        color:hover?style.hoverColor:style.color,
        backgroundColor:hover?style.hoverBg:style.bg,
    }
  return (
    <>
    <button 
    onClick={handleClick} 
    style={buttonStyle} 
    onMouseEnter={()=>setHover(true)}
    onMouseLeave={()=>setHover(false)}
    >
    
    {text}
        
    </button>
    
    </>
  )
}

export default MyButtons
