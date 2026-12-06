
import { useSelector } from "react-redux";
import { useLocation, Link } from "react-router-dom";

function Orders() {
  const orders = useSelector((state) => state.orders.items);
  const location = useLocation();

  return (
    <div className="orders-page">
      {location.state?.confirmed && (
        <div className="success-message">
          ✓ Your order has been placed successfully!
        </div>
      )}

      <h1>My Orders</h1>
      <p>Track your shopping history here.</p>

      {orders.length === 0 ? (
        <div className="message">
          You haven't placed any orders yet.
          <br /><br />
          <Link to="/" className="primary-btn">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.orderId}>
              <div className="order-header">
                <h3>{order.orderId}</h3>
                <span className="order-status">
                  {order.status}
                </span>
              </div>

              <p>Customer: {order.customer}</p>
              <p>Date: {order.date}</p>
              <p>Delivery Address: {order.address}</p>
              <p>Phone: {order.phone}</p>

              <h3>Total: ₹{order.total.toFixed(2)}</h3>

              <h4>Products</h4>

              {order.products.map((product) => (
                <p key={product.id}>
                  {product.title} × {product.quantity}
                </p>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
