
import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProductDetails,
  clearSelectedProduct,
} from "../features/products/productSlice";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector(
    (state) => state.products.selectedProduct
  );

  const status = useSelector(
    (state) => state.products.detailStatus
  );

  useEffect(() => {
    dispatch(fetchProductDetails(id));

    return () => dispatch(clearSelectedProduct());
  }, [dispatch, id]);

  if (status === "loading" || status === "idle") {
    return <div className="message">Loading product...</div>;
  }

  if (status === "failed" || !product) {
    return <div className="message error">Product not found.</div>;
  }

  return (
    <div className="details-page">
      <div className="details-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="details-info">
        <p className="category">{product.category}</p>

        <h1>{product.title}</h1>

        <p className="rating">
          ⭐ {product.rating?.rate} / 5
        </p>

        <h2>₹{(product.price * 85).toFixed(2)}</h2>

        <p>{product.description}</p>

        <button
          className="primary-btn"
          onClick={() =>
            dispatch(
              addToCart({
                ...product,
                price: product.price * 85,
              })
            )
          }
        >
          Add to Cart
        </button>

        <br /><br />

        <Link to="/" className="back-link">
          ← Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default ProductDetails;
