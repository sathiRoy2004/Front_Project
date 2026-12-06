
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { placeOrder } from "../features/orders/orderSlice";
import { clearCart, selectFinalTotal } from "../features/cart/cartSlice";

function Checkout() {
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);
  const total = useSelector(selectFinalTotal);
  const status = useSelector((state) => state.orders.status);

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (items.length === 0) return;

    const result = await dispatch(
      placeOrder({
        customer: user,
        address,
        phone,
        products: items,
        total,
      })
    );

    if (placeOrder.fulfilled.match(result)) {
      dispatch(clearCart());

      navigate("/orders", {
        state: { confirmed: true },
      });
    }
  };

  return (
    <div className="checkout-page">
      <form className="checkout-card" onSubmit={handleCheckout}>
        <h1>Checkout</h1>
        <p>Complete your delivery information.</p>

        <label>Customer Name</label>
        <input value={user || ""} readOnly />

        <label>Phone Number</label>
        <input
          required
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter phone number"
        />

        <label>Delivery Address</label>
        <textarea
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter complete address"
        />

        <div className="checkout-total">
          Final Amount: ₹{total.toFixed(2)}
        </div>

        <button
          className="primary-btn full-btn"
          disabled={status === "loading" || items.length === 0}
        >
          {status === "loading"
            ? "Placing Order..."
            : "Place Order"}
        </button>
      </form>
    </div>
  );
}

export default Checkout;
