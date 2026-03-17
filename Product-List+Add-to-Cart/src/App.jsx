import React, { useState, useCallback } from "react";

const Product = React.memo(({ item, addToCart }) => {
  console.log("Product Rendered:", item.name);

  return (
    <div>
      <h3>{item.name}</h3>
      <button onClick={() => addToCart(item)}>
        Add To Cart
      </button>
    </div>
  );
});

function App() {
  const [cart, setCart] = useState([]);
  const [count, setCount] = useState(0);

  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 3, name: "Headphones" }
  ];

  const addToCart = useCallback((product) => {
    setCart((prev) => [...prev, product]);
  }, []);

  console.log("App Rendered");

  return (
    <div>
      <h2>Cart Items: {cart.length}</h2>

      <button onClick={() => setCount(count + 1)}>
        Counter {count}
      </button>

      {products.map((item) => (
        <Product
          key={item.id}
          item={item}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default App;