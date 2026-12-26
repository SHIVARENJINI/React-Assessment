import React, {useContext} from 'react'
import dataContext from './CreateContext'

function Five() {
  const {name, setName, email, setEmail} = useContext(dataContext)
  return (
    <div>
        <h1>Student Details</h1>
        <input 
         type='text'
         placeholder='Enter your name'
         onChange={(e)=> setName(e.target.value)}
         /><br/><br/>
         <input
         type='email'
         placeholder='enter your email'
         onChange={(e)=> setEmail(e.target.value)}

         /><br/><br/>
         <h2>Display</h2>
         <p>Name:{name}</p>
         <p>Email:{email}</p>
      
    </div>
  )
}

export default Five
