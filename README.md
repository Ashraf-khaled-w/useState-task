# Steps Application

A simple React application to track progress through three steps.

## Features

- **Step Navigation**: Move between steps using "Previous" and "Next" buttons.
- **Visual Feedback**: Active step is highlighted.
- **Boundary Protection**: Buttons are disabled when you can't go further.
- **Responsive Design**: Clean and modern UI.

## Code Snippets

### App.jsx

```javascript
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
```
