import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home";
import Authent from "./pages/Authent";
import Checkout from "./pages/Checkout";
import ProductDetails from "./pages/ProductDetails";
import Navbar from "./Components/Navbar";
import './App.css';


function App() {

  return (
    <div className="app">

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/authent" element={<Authent />} />

        <Route path="/checkout" element={<Checkout />} />

        <Route path="/product/:id" element={<ProductDetails />} />

      </Routes>

      <footer className="footer">

  <h2>Thank You for Choosing ShopHub ❤️</h2>

  <p>
    We appreciate your trust and support. 
    We are committed to providing you with quality products,
    great prices, and the best shopping experience.
  </p>

  <div className="footer-links">

    <div>
      <h3>Shop</h3>
      <p>New Arrivals</p>
      <p>Best Sellers</p>
      <p>Accessories</p>
    </div>

    <div>
      <h3>Customer Support</h3>
      <p>Contact Us</p>
      <p>Shipping Information</p>
      <p>Returns & Refunds</p>
    </div>

    <div>
      <h3>Follow Us</h3>
      <p>Instagram</p>
      <p>Facebook</p>
      <p>TikTok</p>
    </div>

  </div>

  <p className="copyright">
    © 2026 ShopHub. All rights reserved.
  </p>

</footer>

    </div>
  );
}


export default App;