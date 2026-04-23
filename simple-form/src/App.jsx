import React, { useState } from 'react'

const App = () => {
  const [formData, setFormData] = useState({
    name:'',
    email:'',
    phone:'',
    gender:'',
    hobbies:[],
    country:''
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

  const handleSubmit=(e)=> {
     e.preventDefault()
    console.log(formData);
    
  }
  return (
    <>
    
    <form onSubmit={handleSubmit}>
      <b>Name :- </b>
      <input type="text" name="name" placeholder='Enter your name' onChange={handleChange} /> <br /> <br />

      <b>Email :- </b>
      <input type="email" name="email" placeholder='Enter your email' onChange={handleChange} /> <br /> <br />

      <b>Phone :- </b>
      <input type="number" name="phone" placeholder='Enter your number' onChange={handleChange} /> <br /> <br />

      <b>Gender :- </b>
      <input type="radio" name="gender" value='Male' onChange={handleChange} />
      <span>Male</span>

      <input type="radio" name="gender" value='Female' onChange={handleChange} />
      <span>Female</span>
<br /> <br />
      <b>Hobby :- </b>
      <input type="checkbox" name="hobbies" value='reading'  onChange={handleChange} />
      <span>Reading</span>

      <input type="checkbox" name="hobbies" value='travelling' onChange={handleChange} />
      <span>Travelling</span>

      <input type="checkbox" name="hobbies" value='coding' onChange={handleChange} />
      <span>Coding</span>

<br /> <br />
      <b>City :- </b>
      <select name='country' onChange={handleChange}>
        <option value="">--Select--</option>
        <option value="Ayodhya">Ayodhya</option>
        <option value="Lucknow">Lucknow</option>
        <option value="Prayag Raj">Prayag Raj</option>
        <option value="Ambedkar Nagar">Ambedkar Nagar</option>
      </select>

      <br /> <br />

      <button type='submit'>Submit</button>
    </form>
    
    </>
  )
}

export default App
