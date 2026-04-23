import React from 'react'
import { useState } from 'react'

const App = () => {
  const [name, setName] = useState('')
  const [gender, setGender] = useState('')
  const [hobby, setHobby] = useState([])
  const [country, setCountry] = useState('')

    const [formData, setFormData] = useState({
    name: '',
    gender: '',
    hobby: [],
    country: ''
  })


const handleChange=(e)=>{
    const {name,value,type,checked} = e.target
    if (type==="checkbox") {
      if (checked) {
        setFormData({
          ...formData,
          hobbies:[...formData.hobbies,value]
        })

      } else {
        setFormData({
          ...formData,
          hobbies:formData.hobbies.filter((h)=>h!==value)
        })
      }
    } else {
      setFormData({
        ...formData,
        [name]:value
      })
    }
    
  }




  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(formData)
  }

  return (
    <>
    
    
    <form onSubmit={handleSubmit}>
      <b>Name:- </b>
      <input type="text" name='name' onChange={(e)=>setName(e.target.value)} /> <br /> <br />

      <b>Gender:- </b>
      <input type="radio" value='Male' onChange={(e)=>setGender(e.target.value)} />
      <span>Male</span>
      
      <input type="radio" value='Female' onChange={(e)=>setGender(e.target.value)} />
      <span>Female</span> <br /> <br />

      <b>Hobby:- </b>
      <input type="checkbox" value='hobbies' onChange={(e)=>setHobby(e.target.value)} /> Reading
      <input type="checkbox" value='hobbies' onChange={(e)=>setHobby(e.target.value)}/> Coding <br /> <br />

      <b>City:-</b>

      <select>
        <option value="">--Select--</option>
        <option value="">Ayodhya</option>
        <option value="">Allahabad</option>
        <option value="">Lucknow</option>
      </select> <br /> <br />

      <button type='submit'>Send</button>

    </form>
    
    
    </>
  )
}

export default App
