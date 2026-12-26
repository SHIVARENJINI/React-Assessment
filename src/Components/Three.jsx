import React from 'react'

function Three(props) {
  return (
    <div className="course-card">

      <h2>Course Details</h2>

      <p>Course Name: {props.name}</p>

      <p>Trainer: {props.trainer}</p>

      <p>Duration: {props.duration}</p>

    </div>
  )
}

export default Three