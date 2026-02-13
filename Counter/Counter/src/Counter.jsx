import { useState } from "react"
import './Counter.css'

const Counter=()=>{
    const [Counter,setCounter]=useState(0)

    const increment=()=>{
        setCounter(Counter+1)
    }

    const decrement=()=>{
        if(Counter>0){
            setCounter(Counter-1)
        }
       

    }


return(

    <>
     <div className="counter-container">
      <button onClick={increment}>Increment</button>
      <h2 className="counter-value">{Counter}</h2>
      <button onClick={decrement}>Decrement</button>
    </div>
    </>
)
}
export default Counter