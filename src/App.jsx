import { useState } from "react";

const messages = ["Learn React ⚛️", "Apply for jobs 💼", "Invest your new income 🤑"];

function App() {
  const [steps, setSteps] = useState(1);

  function handlePrevious() {
    if (steps > 1) setSteps((s) => s - 1);
  }

  function handleNext() {
    if (steps < 3) setSteps((s) => s + 1);
  }

  return (
    <>
      <div className="steps">
        <div className="numbers">
          <div className={steps >= 1 ? "active" : ""}>1</div>
          <div className={steps >= 2 ? "active" : ""}>2</div>
          <div className={steps >= 3 ? "active" : ""}>3</div>
        </div>
        <div className="message">{messages[steps - 1]}</div>
        <div className="buttons">
          <button onClick={handlePrevious} className={steps === 1 ? "disabled" : ""}>
            Previous
          </button>
          <button onClick={handleNext} className={steps === 3 ? "disabled" : ""}>
            Next
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
