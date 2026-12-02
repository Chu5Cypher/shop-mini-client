import { useState } from "react";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const [imgSrc, setImgSrc] = useState(product.image);
  const outOfStock = product.stock === 0;

  return (
    <article className={`product-card ${outOfStock ? "product-card--out" : ""}`}>
      <div className="product-card__media">
        <img
          src={imgSrc}
          alt={product.name}
          loading="lazy"
          onError={() => setImgSrc("/images/placeholder.png")}
        />
        {outOfStock && (
          <div className="out-of-stock-overlay" aria-label="Hết hàng">
            <span className="out-of-stock-label">Hết hàng</span>
          </div>
        )}
      </div>

      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title" title={product.name}>
          {product.name}
        </h3>
        <p className="product-price">{formatPrice(product.price)}</p>

        <button
          type="button"
          className="btn product-btn"
          disabled={outOfStock}
          onClick={() => onAdd(product)}
        >
          {outOfStock ? "Hết hàng" : "Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}