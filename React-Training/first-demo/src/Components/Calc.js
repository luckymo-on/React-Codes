import React, { useState } from "react";

export default function Calculator() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [operation, setOperation] = useState('+');
  const [result, setResult] = useState(null);

  function calculate() {
    const a = Number(num1);
    const b = Number(num2);
    let res = 0;

    switch (operation) {
      case '+':
        res = a + b;
        break;
      case '-':
        res = a - b;
        break;
      case '*':
        res = a * b;
        break;
      case '/':
        res = b !== 0 ? a / b : 'Error (divide by 0)';
        break;
      default:
        res = 'Invalid Operation';
    }

    setResult(res);
  }

  return (
    <div className="container mt-5 text-center"style={{maxWidth: "400px"}}>
      <h2>Calculator</h2>

      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        className="form-control my-2"
      />
      
      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        className="form-control my-2"
      />

      <select
        value={operation}
        onChange={(e) => setOperation(e.target.value)}
        className="form-select my-2"
      >
        <option>Choose....</option>
        <option value="+">➕ Add</option>
        <option value="-">➖ Subtract</option>
        <option value="*">✖️ Multiply</option>
        <option value="/">➗ Divide</option>
      </select>

      <button className="btn btn-primary my-2" onClick={calculate}>
        Calculate
      </button>

      {result !== null && (
        <h3 className="mt-3">Result: {result}</h3>
      )}
    </div>
  );
}
