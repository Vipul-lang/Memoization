import React, { useState, useCallback } from "react";

const Child = React.memo(({ onClick }) => {
  console.log("Child Rendered");

  return (
    <button onClick={onClick}>
      Child Button
    </button>
  );
});

function App() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Child Button Clicked");
  }, []);

  console.log("App Rendered");

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Count {count}
      </button>

      <Child onClick={handleClick} />
    </div>
  );
}

export default App;