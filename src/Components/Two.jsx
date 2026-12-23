import React from 'react'
import { useState } from 'react'

function Two() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Arun" },
    { id: 2, name: "Priya" },
    { id: 3, name: "Rahul" }
  ])
  return (
    <div>
      <h1>Employee Details</h1>
      {employees.map((employee)=>{
        <h2 key={employee.id}>{employee.name}</h2>
      })}

    </div>
  )
}

export default Two
