
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  selectFilteredProducts,
  selectCategories,
} from "../features/products/productSlice";

import {
  setSearch,
  setCategory,
  setSort,
} from "../features/cart/cartSlice";

import ProductCard from "../components/ProductCard";
import { Search, Package } from "lucide-react";

function Home() {
  const dispatch = useDispatch();

  const products = useSelector(selectFilteredProducts);
  const categories = useSelector(selectCategories);

  const status = useSelector((state) => state.products.status);
  const error = useSelector((state) => state.products.error);

  const preferences = useSelector(
    (state) => state.cart.preferences
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  return (
    <div className="home-page">
      <section className="hero">
        <div>
          <p className="hero-tag">YOUR EVERYDAY SHOPPING DESTINATION</p>
          <h1>Discover products you'll love.</h1>
          <p>
            Explore quality products, amazing deals and a
            smoother shopping experience.
          </p>

          <a href="#products" className="hero-btn">
            Shop Now
          </a>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <p className="section-tag">OUR COLLECTION</p>
            <h2>Explore Products</h2>
          </div>
          <span>{products.length} Products</span>
        </div>

        <div className="filters">
          <div className="search-box">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search products..."
              value={preferences.search || ""}
              onChange={(e) =>
                dispatch(setSearch(e.target.value))
              }
            />
          </div>

          <select
            value={preferences.category}
            onChange={(e) =>
              dispatch(setCategory(e.target.value))
            }
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "all"
                  ? "All Categories"
                  : category}
              </option>
            ))}
          </select>

          <select
            value={preferences.sort}
            onChange={(e) =>
              dispatch(setSort(e.target.value))
            }
          >
            <option value="default">Default Sorting</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {status === "loading" && (
          <div className="message">
            <div className="spinner"></div>
            Loading products...
          </div>
        )}

        {status === "failed" && (
          <div className="message error">
            {error}
            <button onClick={() => dispatch(fetchProducts())}>
              Try Again
            </button>
          </div>
        )}

        {status === "succeeded" && products.length === 0 && (
          <div className="message">
            <Package size={35} />
            No products found. Try another search.
          </div>
        )}

        {status === "succeeded" && products.length > 0 && (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
