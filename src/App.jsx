import { useState } from "react";

import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import FoodDetail from "./pages/FoodDEtail";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";

function App() {

  const [cart, setCart] = useState([]);

  // Add item to cart
  function addToCart(food) {

    if (!food.available) return;

    setCart((oldCart) => {

      const existingItem = oldCart.find(
        (item) => item.id === food.id
      );

      if (existingItem) {

        return oldCart.map((item) =>
          item.id === food.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );

      }

      return [
        ...oldCart,
        { ...food, qty: 1 }
      ];

    });

  }

  // Increase quantity
  function increaseQty(id) {

    setCart((oldCart) =>
      oldCart.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );

  }

  // Decrease quantity
  function decreaseQty(id) {

    setCart((oldCart) =>
      oldCart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );

  }

  // Remove item
  function removeItem(id) {

    setCart((oldCart) =>
      oldCart.filter((item) => item.id !== id)
    );

  }

  // Clear cart
  function clearCart() {
    setCart([]);
  }

  // Calculate cart quantity
  const cartCount = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  return (
    <>

      <Navbar cartCount={cartCount} />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/menu"
          element={<Menu addToCart={addToCart} />}
        />

        <Route
          path="/menu/:id"
          element={<FoodDetail addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeItem={removeItem}
              clearCart={clearCart}
            />
          }
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </>
  );
}

export default App;