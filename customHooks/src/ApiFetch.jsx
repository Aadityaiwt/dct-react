import React, { useEffect } from 'react'

const ApiFetch = () => {

    const fetchData = async()=>{
        try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    const data = await res.json()
    if(!res.ok) {
        throw new Error("Something went wrong");
    }
    console.log(data);
    } catch (error) {
        console.log(error);
        
    }
}
    useEffect(()=>{
        fetchData()
    }, [])
    
  return (
    <>
    <h1>Fetch API</h1>
    </>
  )
}

export default ApiFetch
