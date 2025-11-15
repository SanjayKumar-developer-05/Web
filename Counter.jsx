import React from 'react'             //rafce(TAB) -> provides a basic jsx Structure.
import { useState } from "react";
import "./counter.css"

const Counter = () => {
  const [countvalue,setCountvalue]=useState(0); //Hook
  return (
    <div>
      <h1>Counter</h1>
      <h2>{countvalue}</h2>
      <div className="btn">
        <button onClick={()=>setCountvalue(countvalue+1)}>Increment</button>
        <button onClick={()=>setCountvalue(countvalue-1)}>Decrement</button>
      </div>
    </div>
  )
}

export default Counter