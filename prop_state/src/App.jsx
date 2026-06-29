import React, { useState } from 'react'

const App = () => {
let [count,setCount]=useState(0);
let[flag,setFlag]=useState(true)

  return (
    <div>
      <h1>Count is - {count}</h1>
      <button onClick={()=>{
        setCount(count+1)
      }}>Increment</button>
      <button onClick={()=>{
        setFlag(false);
      }}>Change Boolean</button>
    </div>
  )
}

export default App
