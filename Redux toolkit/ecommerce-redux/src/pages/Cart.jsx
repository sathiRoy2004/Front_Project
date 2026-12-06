
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import {
  updateQuantity,
  removeFromCart,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectFinalTotal,
} from "../features/cart/cartSlice";

function Cart() {
  const dispatch = useDispatch();

  const items = useSelector((state) => state.cart.items);

  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const total = useSelector(selectFinalTotal);

  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty!</h2>
        <p>Discover something special today.</p>
        <Link to="/" className="primary-btn">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div className="cart-item-info">
                <h3>{item.title}</h3>
                <p>₹{item.price.toFixed(2)}</p>

                <div className="quantity">
                  <button
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity - 1,
                        })
                      )
                    }
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity + 1,
                        })
                      )
                    }
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="cart-item-end">
                <strong>
                  ₹{(item.price * item.quantity).toFixed(2)}
                </strong>

                <button
                  className="remove-btn"
                  onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="summary-card">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Discount</span>
            <span className="discount">
              -₹{discount.toFixed(2)}
            </span>
          </div>

          <div className="summary-row">
            <span>GST (18%)</span>
            <span>₹{tax.toFixed(2)}</span>
          </div>

          <div className="summary-row final-total">
            <strong>Total</strong>
            <strong>₹{total.toFixed(2)}</strong>
          </div>

          <Link to="/checkout" className="checkout-btn">
            Proceed to Checkout →
          </Link>

          <Link to="/" className="continue-link">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
