import React, { useState } from 'react'

const Taskdesign = () => {
    const[count,setCount]=useState(0);

    const Increment=()=>{
        setCount(count+1);
    }

    const Decrement=()=>{
        setCount(count-1);
    }


  return (
    <div style={{margin:"auto",padding:'20px',width:"100%",height:"100vh",textAlign:'center'}}>
        <button onClick={Increment}>Inc</button>
        <button onClick={Decrement}>Dec</button>
        <h2>{count}</h2>
      
    </div>
  )
}

export default Taskdesign