// How it works
// Calculation runs only when count changes
// Otherwise React uses stored value


import { useMemo, useState } from 'react';
import './App.css'
import Home from './Home';

function App() {
  const [count, setCount] = useState(0);

  // const expensiveCalculation = useMemo(() => {
  //   console.log("Calculating...");
  //   return count * 2;
  // }, [count]);

  return (
    <div>
      {/* <h2>{expensiveCalculation}</h2> */}
      {/* <button onClick={() => setCount(count + 1)}>Increase</button> */}
      <Home/>
    </div>
  );
}
export default App



