{/*implementing usestate concept By using increment,decrement and reset*/}

import React from 'react';
import {useState} from 'react';

function Counter(){
    const [count,setCount]=useState(0);

     const handleIncrement=()=>{
        setCount(count+1);
     };

     const handleDecrement=()=>{
        setCount(count-1);
     };

     const handleReset=()=>{
        setCount(0);
     };
     return (
        <div>
            <h1>Count:{count}</h1>
            <button onClick={handleIncrement}>+</button>
            <button onClick={handleDecrement}>-</button>
            <button onClick={handleReset}>Reset</button>
        </div>
     );
  
}
export default Counter;