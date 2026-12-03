import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

const FALLBACK_IMG = "/images/placeholder.png";

function CartItemThumb({ src, alt }: { src: string; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_IMG);

  useEffect(() => {
    setImgSrc(src || FALLBACK_IMG);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className="cart-item__thumb"
      onError={() => {
        if (imgSrc !== FALLBACK_IMG) {
          setImgSrc(FALLBACK_IMG);
        }
      }}
    />
  );
}

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <section className="container cart-page">
        <div className="cart-empty">
          <h2 className="cart-empty__title">Giỏ hàng đang trống</h2>
          <p className="cart-empty__desc">
            Bạn chưa chọn sản phẩm nào. Khám phá linh kiện PC, thiết bị điện tử
            và phụ kiện tại 101Store nhé.
          </p>
          <Link to="/" className="btn cart-btn--primary">
            ← Tiếp tục mua sắm
          </Link>
        </div>
      </section>
    );
  }

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="container cart-page">
      <div className="cart-header">
        <div>
          <h2 className="section-title cart-header__title">Giỏ hàng của bạn</h2>
          <p className="cart-header__sub">
            Đang có <strong>{totalCount}</strong> sản phẩm trong giỏ hàng
          </p>
        </div>

        <div className="cart-header__actions">
          <Link to="/" className="cart-back-link">
            ← Tiếp tục mua sắm
          </Link>
          <button
            type="button"
            className="cart-clear-btn"
            onClick={clear}
          >
            Xóa hết
          </button>
        </div>
      </div>

      <div className="cart-layout">
        <div className="cart-table-wrap">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Đơn giá</th>
                <th>Số lượng</th>
                <th>Thành tiền</th>
                <th aria-label="Thao tác"></th>
              </tr>
            </thead>
            <tbody>
              {items.map(({ product, quantity }) => (
                <tr key={product.id}>
                  <td data-label="Sản phẩm">
                    <div className="cart-item">
                      <Link
                        to={`/products/${product.id}`}
                        className="cart-item__img-link"
                      >
                        <CartItemThumb src={product.image} alt={product.name} />
                      </Link>
                      <div className="cart-item__info">
                        <span className="cart-item__cat">{product.category}</span>
                        <Link
                          to={`/products/${product.id}`}
                          className="cart-item__name"
                        >
                          {product.name}
                        </Link>
                        <span className="cart-item__stock">
                          Tồn kho: {product.stock}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td data-label="Đơn giá" className="cart-price">
                    {formatPrice(product.price)}
                  </td>

                  <td data-label="Số lượng">
                    <div className="qty">
                      <button
                        type="button"
                        aria-label={`Giảm số lượng ${product.name}`}
                        onClick={() => changeQuantity(product.id, quantity - 1)}
                      >
                        −
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        aria-label={`Tăng số lượng ${product.name}`}
                        onClick={() => changeQuantity(product.id, quantity + 1)}
                        disabled={quantity >= product.stock}
                      >
                        +
                      </button>
                    </div>
                  </td>

                  <td data-label="Thành tiền" className="cart-subtotal">
                    {formatPrice(product.price * quantity)}
                  </td>

                  <td data-label="Xóa">
                    <button
                      type="button"
                      className="cart-remove-btn"
                      onClick={() => remove(product.id)}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="cart-summary-card">
          <h3 className="cart-summary-card__title">Tóm tắt đơn hàng</h3>

          <div className="cart-summary-row">
            <span>Số lượng mặt hàng</span>
            <span>{items.length}</span>
          </div>

          <div className="cart-summary-row">
            <span>Tổng số lượng</span>
            <span>{totalCount}</span>
          </div>

          <div className="cart-summary-row">
            <span>Phí vận chuyển</span>
            <span className="cart-summary-free">Miễn phí</span>
          </div>

          <div className="cart-summary-divider" />

          <div className="cart-summary-total">
            <span>Tổng cộng</span>
            <strong>{formatPrice(total)}</strong>
          </div>

          <button
            type="button"
            className="btn cart-checkout-btn"
            disabled
          >
            Đặt hàng (buổi 7)
          </button>
        </aside>
      </div>
    </section>
  );
}