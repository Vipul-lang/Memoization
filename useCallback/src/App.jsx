import React, { useState, useCallback } from "react";

function App() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Button Clicked");
  }, []);

  console.log("App Rendered");

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Count {count}
      </button>

      {/* <Child clickFn={handleClick} /> */}
    </div>
  );
}

// function Child({ clickFn }) {
//   console.log("Child Rendered");

//   return (
//     <div>
//       <button onClick={clickFn}>Click Child</button>
//     </div>
//   );
// }

export default App;