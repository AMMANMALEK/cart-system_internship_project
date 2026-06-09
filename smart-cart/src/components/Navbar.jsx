import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();
  const { pathname } = useLocation();

  const linkClass = (path) =>
    `text-sm font-medium transition-colors ${
      pathname === path ? "text-indigo-600" : "text-gray-600 hover:text-indigo-600"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl text-indigo-600">
          🛒 SmartCart
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/" className={linkClass("/")}>Products</Link>
          <Link to="/cart" className={linkClass("/cart")}>
            Cart
            {totalItems > 0 && (
              <span className="ml-1.5 bg-indigo-600 text-white text-xs rounded-full px-1.5 py-0.5">
                {totalItems}
              </span>
            )}
          </Link>
          <Link to="/checkout" className={linkClass("/checkout")}>Checkout</Link>
        </div>
      </div>
    </nav>
  );
}
