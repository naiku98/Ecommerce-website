import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const { cart, total } = useContext(CartContext);

  return (
    <div className="container">
      <h1>Shopping Cart</h1>

      <p>Items: {cart.length}</p>

      <h2>Total: ${total.toFixed(2)}</h2>
    </div>
  );
}