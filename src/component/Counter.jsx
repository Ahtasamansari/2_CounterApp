import React, { useState } from "react";
import './Counter.css';
const Counter = () => {
  const [count, setCount] = useState(0);

  function handleClick() {
    if (count == 0) {
      setCount = false;
    }
    setCount(count - 10);
  }
  return (
    <div className="myDiv">
      <h2>Counter App</h2>
      <h2>
         Value of Counter is:{count}
      </h2>
      <button className="btn1" onClick={() => setCount(count + 10)}>Click me</button>
      <button   className="btn1" onClick={() => setCount(0)}>Reset</button>
      <button  className="btn1" onClick={handleClick}>Click me</button>
    </div>
  );
};

export default Counter;
