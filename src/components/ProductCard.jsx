import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.name}
      />

      <div className="product-content">

        <h3>{product.name}</h3>

        <p>
          Anime: {product.anime}
        </p>

        <h2>
          ₹{product.price}
        </h2>

        <Link
          className="product-btn"
          to={`/product/${product.id}`}
        >
          View Product
        </Link>

      </div>

    </div>
  );
}

export default ProductCard;