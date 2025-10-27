import React, { useState, useEffect } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([]);

  // Issue 6: Infinite loop - missing dependency array
  useEffect(() => {
    setHistory(prev => [...prev, count]);
  }); // This will cause infinite re-renders!

  const increment = () => {
    setCount(prev => prev + step);
  };

  const decrement = () => {
    setCount(prev => prev - step);
  };

  const reset = () => {
    setCount(0);
    setHistory([0]); // Issue 7: Not clearing history properly
  };

  // Issue 8: Expensive calculation on every render
  const expensiveCalculation = () => {
    console.log('Expensive calculation running...');
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += i;
    }
    return result;
  };

  const expensiveValue = expensiveCalculation(); // This runs on every render!

  return (
    <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
      <h3>Counter Component</h3>
      <div style={{ fontSize: '24px', marginBottom: '10px' }}>
        Count: {count}
      </div>
      
      <div style={{ marginBottom: '10px' }}>
        <label>Step: </label>
        <input
          type="number"
          value={step}
          onChange={(e) => setStep(parseInt(e.target.value) || 1)}
          style={{ width: '60px' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <button onClick={increment} style={{ marginRight: '5px' }}>+</button>
        <button onClick={decrement} style={{ marginRight: '5px' }}>-</button>
        <button onClick={reset}>Reset</button>
      </div>

      <div style={{ fontSize: '12px', color: '#666' }}>
        Expensive calculation result: {expensiveValue}
      </div>

      <div style={{ marginTop: '10px' }}>
        <strong>History:</strong> {history.slice(-5).join(', ')}
        {history.length > 5 && '...'}
      </div>
    </div>
  );
};

export default Counter;