import "./styles.css";
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  const [step, setStep] = useState(1);

  const date = new Date();

  function handleAdd() {
    setCount(count + step);
  }

  function handleMinus() {
    setCount(count - step);
  }

  function handleAddStep() {
    setStep(step + 1);
  }

  function handleMinusStep() {
    if (step > 1) setStep(step - 1);
  }

  const targetDate = new Date(date);
  targetDate.setDate(date.getDate() + count);

  return (
    <div>
      <p>
        {targetDate.toDateString()}
        {/*today is {date.getDate()} / {date.getMonth() + 1} / {date.getFullYear()}*/}
      </p>
      <p>count:{count}</p>
      <button onClick={handleAdd}>+</button>
      <button onClick={handleMinus}>-</button>
      <p>step:{step}</p>
      <button onClick={handleAddStep}>+</button>
      <button onClick={handleMinusStep}>-</button>
    </div>
  );
}
