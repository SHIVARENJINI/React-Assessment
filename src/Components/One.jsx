import React from 'react'

function One(props) {
  return (
    <div>
      <p>Name:{props.name}</p>
      <p>Department:{props.dep}</p>
      <p>CGPA:{props.cgpa}</p>
    </div>
  )
}

export default One
