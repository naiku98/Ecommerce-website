import { useParams } from "react-router-dom";
import { useContext } from "react";
import { getProducts } from "../data/products";
import { CartContext } from "../context/CartContext";

export default function ProductDetails() {

  const { id } = useParams();

  const products = getProducts();
  const product = products.find((p) => p.id === Number(id));

  const { addToCart } = useContext(CartContext);

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div className="product-details">

      <div className="details-image-box">
        <img
          src={product.image}
          alt={product.name}
          className="details-image"
        />
      </div>


      <div className="details-content">

        <h1>{product.name}</h1>

        <h2 className="product-card-price">
          ${product.price}
        </h2>

        <p>⭐ Rating: {product.rating}/5</p>

        <p><strong>Brand:</strong> {product.brand}</p>

        <p><strong>Category:</strong> {product.category}</p>

        <p><strong>Color:</strong> {product.color}</p>

        <p><strong>Warranty:</strong> {product.warranty}</p>

        <p><strong>Shipping:</strong> {product.shipping}</p>

        <p><strong>Status:</strong> {product.stock}</p>


        <h3>Description</h3>

        <p>
          {product.description}
        </p>


        <button
          className="btn btn-primary"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>


      </div>

    </div>
  );
}