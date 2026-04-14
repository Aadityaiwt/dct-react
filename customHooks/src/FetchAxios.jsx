import React, { useEffect } from 'react'
import axios from 'axios'

const FetchAxios = () => {
    const fetchData = async()=> {
        try {
            const res = await axios.get('https://jsonplaceholder.typicode.com/users')
            console.log(res.data);
            
        } catch (error) {
            console.log(error);
            
        }
    }
    useEffect(()=> {
        fetchData()
    }, [])
  return (
    <>
    
    <h1>Using axios Fetch API</h1>
    
    </>
  )
}

export default FetchAxios
