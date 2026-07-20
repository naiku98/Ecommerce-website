import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        ShopHub
      </Link>

      <div className="navbar-menu">
        <Link to="/" className="navbar-link">
          Home
        </Link>

        <Link to="/checkout" className="navbar-link">
          Cart ({cart.length})
        </Link>

        <Link to="/authent" className="btn btn-secondary">
          Login
        </Link>

        <Link to="/authent" className="btn btn-primary">
          Signup
        </Link>
      </div>
    </nav>
  );
}