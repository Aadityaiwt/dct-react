import React, { memo } from 'react'

const Child = ({ved}) => {
    console.log('render');
    
  return (
    <>
    
   <button onClick={ved}>Click Button</button>
    
    </>
  )
}

export default memo(Child)
