import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts, getCategories } from "../utils/product";
import type { SortOrder } from "../utils/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const visible = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });

  return (
    <div className="container">
      <Banner />

      {loading && <p className="status">Đang tải sản phẩm...</p>}

      {!loading && error && (
        <p className="status error">
          Không tải được dữ liệu sản phẩm ({error}). Kiểm tra lại file{" "}
          <code>public/data/products.json</code>.
        </p>
      )}

      {!loading && !error && (
        <>
          <SearchBar
            keyword={keyword}
            category={category}
            sort={sort}
            categories={getCategories(products)}
            onKeywordChange={setKeyword}
            onCategoryChange={setCategory}
            onSortChange={setSort}
          />
          <div id="products-section">
            <ProductList title="Sản phẩm nổi bật" items={visible} />
          </div>
        </>
      )}
    </div>
  );
}