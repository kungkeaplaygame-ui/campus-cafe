import { useState } from "react";
import { Link } from "react-router";

function Cart({
  cart,
  increaseQty,
  decreaseQty,
  removeItem,
  clearCart
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupTime, setPickupTime] = useState("");

  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(null);

  // Calculate total price
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // Form validation
  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^\d{9,10}$/.test(phone.trim())) {
      newErrors.phone = "Phone must be 9 to 10 digits";
    }

    if (!pickupTime) {
      newErrors.pickupTime = "Please choose pickup time";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Save successful order
    setOrderPlaced({
      name: name.trim(),
      time: pickupTime
    });

    // Clear cart
    clearCart();
  }

  // Check successful order first
  if (orderPlaced) {
    return (
      <div className="page success">

        <h1>Thank You! 🎉</h1>

        <p>
          Thank you, {orderPlaced.name}!
        </p>

        <p>
          Your order will be ready at {orderPlaced.time}.
        </p>

        <Link to="/menu">
          Back to Menu
        </Link>

      </div>
    );
  }

  // Empty cart
  if (cart.length === 0) {
    return (
      <div className="page">

        <h1>Your Cart</h1>

        <p>Your cart is empty</p>

        <Link to="/menu">
          Go to Menu
        </Link>

      </div>
    );
  }

  return (
    <div className="page">

      <h1>Your Cart 🛒</h1>

      {cart.map((item) => (

        <div className="cart-item" key={item.id}>

          <h3>
            {item.icon} {item.name}
          </h3>

          <p>
            Price: ${item.price.toFixed(2)}
          </p>

          <p>
            Quantity: {item.qty}
          </p>

          <p>
            Subtotal: ${(item.price * item.qty).toFixed(2)}
          </p>

          <div className="cart-buttons">

            <button onClick={() => increaseQty(item.id)}>
              +
            </button>

            <button onClick={() => decreaseQty(item.id)}>
              -
            </button>

            <button onClick={() => removeItem(item.id)}>
              Remove
            </button>

          </div>

        </div>

      ))}

      <h2>Total: ${total.toFixed(2)}</h2>

      <hr />

      <h2>Place Your Order</h2>

      <form onSubmit={handleSubmit}>

        <label>Name</label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />

        {errors.name && (
          <p className="error">{errors.name}</p>
        )}

        <label>Phone</label>

        <input
          type="text"
          inputMode="numeric"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter phone number"
        />

        {errors.phone && (
          <p className="error">{errors.phone}</p>
        )}

        <label>Pickup Time</label>

        <select
          value={pickupTime}
          onChange={(e) => setPickupTime(e.target.value)}
        >
          <option value="">Select pickup time</option>
          <option value="11:30">11:30</option>
          <option value="12:00">12:00</option>
          <option value="12:30">12:30</option>
        </select>

        {errors.pickupTime && (
          <p className="error">{errors.pickupTime}</p>
        )}

        <button type="submit">
          Place Order
        </button>

      </form>

    </div>
  );
}

export default Cart;