type Props = {
  cartCount: number;
  onCartClick: () => void;
};

export default function Header({ cartCount, onCartClick }: Props) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/" className="logo">
          Shop<span>Mini</span>
        </a>

        <nav className="nav" aria-label="Điều hướng chính">
          <a href="/">Trang chủ</a>
          <a href="/products">Sản phẩm</a>
          <a href="/about">Giới thiệu</a>
        </nav>

        <button
          type="button"
          className={`cart-link ${cartCount > 0 ? "cart-link--has-items" : ""}`}
          onClick={onCartClick}
          aria-label={`Giỏ hàng, ${cartCount} sản phẩm`}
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
          <span className="cart-link__count">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}