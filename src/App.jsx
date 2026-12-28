import {useState} from "react";
import "./App.css";

function App(){
  const[count,setCount]=useState(0);
  const[step,setStep]=useState(1);
  const[history,setHistory]=useState([0]);

  function increase(){
    let newCount = count + step;
  setCount((oldCount) => oldCount + step);     
      setHistory((oldHistory)=>{
        return[...oldHistory,newCount].slice(-5);
      });
  }
  function decrease(){
   let newCount = count - step;
  if (newCount < 0) {
    newCount = 0;
  }
  setCount((oldCount) => Math.max(0, oldCount - step));
      setHistory((oldHistory) => {
        return [...oldHistory, newCount].slice(-5);
      });
      
  }
  function reset(){
    setCount(0);

    setHistory([0]);
  }
  return (
    <div className="container">
      <h1>Counter App</h1>
      <h2>{count}</h2>
      <div className="step">
        <label>Enter Step Size: </label>
        <input
          type="number"
          min="1"
          value={step}
          onChange={(e) => {
            let value = Number(e.target.value);
            if (value >= 1 && Number.isInteger(value)) {
              setStep(value);
            }
          }}
        />
      </div>

      <div className="buttons">
        <button onClick={increase}>
          +
        </button>
        <button
          onClick={decrease}
          disabled={count === 0}
        >      -
        </button>

        <button onClick={reset}>
          Reset
        </button>

      </div>

      <h3>Last 5 Values</h3>

      <ul>
        {[...history].reverse().map((value, index) => (
          <li key={index}>
            {value}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;