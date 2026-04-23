import React, { useState } from 'react'

const Myform1 = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(formData)
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>Name:- </label>
        <input 
          type="text" 
          name="name"
          value={formData.name}
          onChange={handleChange}
        /> <br /><br />

        <label>Email:- </label>
        <input 
          type="email" 
          name="email"
          value={formData.email}
          onChange={handleChange}
        /> <br /><br />

        <label>Password:- </label>
        <input 
          type="password" 
          name="password"
          value={formData.password}
          onChange={handleChange}
        /> <br /><br />

        <label>Phone:- </label>
        <input 
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        /> <br /><br />

        <button type='submit'>Send</button>
      </form>
    </>
  )
}

export default Myform1