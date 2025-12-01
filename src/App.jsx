import { useState } from "react";

const messages = ["Learn React ⚛️", "Apply for jobs 💼", "Invest your new income 🤑"];

function App() {
  const [steps, setSteps] = useState(1);
  const [isVisible, setIsVisible] = useState(true);

  function handlePrevious() {
    if (steps > 1) setSteps((s) => s - 1);
  }

  function handleNext() {
    if (steps < 3) setSteps((s) => s + 1);
  }

  return (
    <>
      <button onClick={() => setIsVisible((v) => !v)} className="absolute top-0 right-0 m-8">
        <span className="close">{isVisible ? "X" : "Show again"}</span>
      </button>
      <div
        className={`steps transition-all duration-500 ease ${isVisible ? "opacity-100" : "opacity-0"}`}
      >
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
