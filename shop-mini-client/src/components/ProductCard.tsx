import { useState } from "react";
import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { add } = useCart();
  const [imgSrc, setImgSrc] = useState(product.image);
  const outOfStock = product.stock === 0;

  return (
    <article className={`product-card ${outOfStock ? "product-card--out" : ""}`}>
      <div className="product-card__media">
        <Link to={`/products/${product.id}`}>
          <img
            src={imgSrc}
            alt={product.name}
            loading="lazy"
            onError={() => setImgSrc("/images/placeholder.png")}
          />
        </Link>
        {outOfStock && (
          <div className="out-of-stock-overlay" aria-label="Hết hàng">
            <span className="out-of-stock-label">Hết hàng</span>
          </div>
        )}
      </div>

      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`} className="product-title-link">
          <h3 className="product-title" title={product.name}>
            {product.name}
          </h3>
        </Link>
        <p className="product-price">{formatPrice(product.price)}</p>

        <button
          type="button"
          className="btn product-btn"
          disabled={outOfStock}
          onClick={() => add(product)}
        >
          {outOfStock ? "Hết hàng" : "Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}