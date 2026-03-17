import React, { useState } from "react";

const Child = React.memo(({ name }) => {
  console.log("Child Rendered");

  return <h2>{name}</h2>;
});

function App() {
  const [count, setCount] = useState(0);

  console.log("App Rendered");

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Count {count}
      </button>

      <Child name="Vipul" />
    </div>
  );
}

export default App;