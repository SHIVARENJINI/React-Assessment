import React from 'react'
import { useState } from 'react'

function Four() {
    const [count,setCount] = useState(0);
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>setCount(count+1)}>Increase</button><br/><br/>
        <button onClick={()=>setCount(count-1)}>Decrease</button><br/><br/>
        <button onClick={()=>setCount(0)}>Reset</button><br/><br/>
      
    </div>
  )
}

export default Four
