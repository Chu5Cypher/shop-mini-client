import type { SortOrder } from "../utils/product";

type Props = {
  keyword: string;
  category: string;
  sort: SortOrder | "";
  categories: string[];
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
};

export default function SearchBar({
  keyword,
  category,
  sort,
  categories,
  onKeywordChange,
  onCategoryChange,
  onSortChange,
}: Props) {
  return (
    <section className="search-bar" aria-label="Bộ lọc và tìm kiếm sản phẩm">
      <div className="search-bar__input-wrap">
        <svg
          className="search-bar__icon"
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
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <input
          type="text"
          className="search-bar__input"
          placeholder="Tìm linh kiện, phụ kiện..."
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
        />

        {keyword && (
          <button
            type="button"
            className="search-bar__clear"
            onClick={() => onKeywordChange("")}
            aria-label="Xóa từ khóa tìm kiếm"
            title="Xóa từ khóa"
          >
            ×
          </button>
        )}
      </div>

      <div className="search-bar__filters">
        <select
          className="search-bar__select"
          aria-label="Chọn danh mục"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="">Tất cả danh mục</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          className="search-bar__select"
          aria-label="Sắp xếp theo giá"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortOrder | "")}
        >
          <option value="">Sắp xếp mặc định</option>
          <option value="asc">Giá: Thấp → Cao</option>
          <option value="desc">Giá: Cao → Thấp</option>
        </select>
      </div>
    </section>
  );
}