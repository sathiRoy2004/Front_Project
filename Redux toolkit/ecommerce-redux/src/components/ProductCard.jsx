
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { ShoppingCart, Star } from "lucide-react";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-image"
      >
        <img src={product.image} alt={product.title} />
      </Link>

      <div className="product-info">
        <p className="category">{product.category}</p>

        <Link
          to={`/product/${product.id}`}
          className="product-title"
        >
          {product.title}
        </Link>

        <div className="rating">
          <Star size={16} fill="#f5a623" color="#f5a623" />
          {product.rating?.rate || "New"}
          <span>({product.rating?.count || 0})</span>
        </div>

        <div className="product-bottom">
          <h3>₹{(product.price * 85).toFixed(2)}</h3>

          <button
            className="add-btn"
            onClick={() =>
              dispatch(
                addToCart({
                  ...product,
                  price: product.price * 85,
                })
              )
            }
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
