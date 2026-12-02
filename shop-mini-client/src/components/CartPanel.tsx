import { useEffect } from "react";
import type { CartItem } from "../utils/cart";
import { calcTotal, countItems } from "../utils/cart";
import { formatPrice } from "../utils/format";

type Props = {
  items: CartItem[];
  onChangeQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onClose: () => void;
};

export default function CartPanel({
  items,
  onChangeQuantity,
  onRemove,
  onClose,
}: Props) {
  const totalCount = countItems(items);
  const totalAmount = calcTotal(items);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="cart-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng"
      onClick={onClose}
    >
      <aside className="cart-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cart-head">
          <div className="cart-head__title">
            <h2>Giỏ hàng</h2>
            <span className="cart-badge">{totalCount}</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
            title="Đóng (Esc)"
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p className="empty">Giỏ hàng đang trống.</p>
            <span>Hãy chọn sản phẩm yêu thích để thêm vào giỏ nhé.</span>
          </div>
        ) : (
          <ul className="cart-list">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="cart-item">
                <div className="cart-item__info">
                  <strong className="cart-item__name">{product.name}</strong>
                  <p className="cart-item__unit">
                    {formatPrice(product.price)} / sp
                  </p>
                  <p className="cart-item__subtotal">
                    Tạm tính: {formatPrice(product.price * quantity)}
                  </p>
                </div>

                <div className="cart-item__actions">
                  <div className="qty">
                    <button
                      type="button"
                      className="qty__btn"
                      onClick={() => onChangeQuantity(product.id, quantity - 1)}
                      aria-label={`Giảm số lượng ${product.name}`}
                    >
                      −
                    </button>
                    <span className="qty__value">{quantity}</span>
                    <button
                      type="button"
                      className="qty__btn"
                      onClick={() => onChangeQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                      aria-label={`Tăng số lượng ${product.name}`}
                      title={
                        quantity >= product.stock
                          ? "Đã đạt số lượng tồn kho tối đa"
                          : "Tăng số lượng"
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => onRemove(product.id)}
                  >
                    Xóa
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="cart-total">
          <div className="cart-total__row">
            <span>Tổng cộng</span>
            <strong className="cart-total__price">
              {formatPrice(totalAmount)}
            </strong>
          </div>
        </div>
      </aside>
    </div>
  );
}