import { Link, NavLink } from "react-router";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const { count } = useCart();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="101Store trang chủ">
          <span className="logo__mark" aria-hidden="true">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="4" width="16" height="16" rx="3" />
              <rect x="9" y="9" width="6" height="6" rx="1" />
              <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
            </svg>
          </span>
          <span className="logo__text">
            101<span>Store</span>
          </span>
          <span className="logo__tag">PC</span>
        </Link>

        <nav className="nav" aria-label="Điều hướng chính">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`}
          >
            Trang chủ
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`}
          >
            Giới thiệu
          </NavLink>
        </nav>

        <Link
          to="/cart"
          className={`cart-link ${count > 0 ? "cart-link--has-items" : ""}`}
          aria-label={`Giỏ hàng, ${count} sản phẩm`}
        >
          <svg
            className="cart-link__icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <span className="cart-link__label">Giỏ hàng</span>
          <span className="cart-link__count">{count}</span>
        </Link>
      </div>
    </header>
  );
}