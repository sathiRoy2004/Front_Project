
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { selectCartCount } from "../features/cart/cartSlice";
import {
  ShoppingBag,
  ShoppingCart,
  User,
  LogOut,
} from "lucide-react";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);
  const cartCount = useSelector(selectCartCount);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <ShoppingBag size={27} />
        Shop<span>Sphere</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/cart">
          <ShoppingCart size={18} />
          Cart
          <span className="cart-count">{cartCount}</span>
        </Link>

        {user && <Link to="/orders">My Orders</Link>}

        {user ? (
          <>
            <span className="welcome">
              <User size={17} /> {user}
            </span>

            <button className="logout-btn" onClick={handleLogout}>
              <LogOut size={17} /> Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="login-link">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
