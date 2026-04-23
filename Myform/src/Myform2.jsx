import React, { useState } from 'react'

const Myform2 = () => {
        const [formData,setFormData] = useState({
            name:"",
            email:"",
            password:"",
        })

    const handleSubmit=(e)=>{
            e.preventDefault()
            console.log(formData);
            
        }

        const handleChange=(e)=>{

            const {name, value} = e.target

            setFormData({
                ...formData,
                [name]:value
            })
        }
  return (
    <>
    
    <form onSubmit={handleSubmit}>
        <label>name: </label>
        <input type="text" name='name' onChange={handleChange}/> <br /> <br />

         <label>email: </label>
        <input type="email" name='email' onChange={handleChange}/> <br /> <br />

         <label>password: </label>
        <input type="password" name='password' onChange={handleChange}/> <br /> <br />

        <button type='submit'>Submit</button>
    </form>

    
    </>
  )
}

export default Myform2