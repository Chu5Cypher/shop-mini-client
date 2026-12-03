import { Link } from "react-router";

const HIGHLIGHTS = [
  {
    title: "Linh kiện & thiết bị chọn lọc",
    desc: "Tập trung vào linh kiện PC, thiết bị điện tử và phụ kiện desk setup với thông tin rõ ràng, cập nhật tồn kho trực tiếp.",
  },
  {
    title: "Tìm kiếm & lọc nhanh gọn",
    desc: "Hỗ trợ tìm theo từ khóa, lọc theo danh mục và sắp xếp giá giúp chọn đúng sản phẩm phù hợp nhu cầu trong vài giây.",
  },
  {
    title: "Giỏ hàng lưu trữ bền vững",
    desc: "Quản lý số lượng, tạm tính và đồng bộ giỏ hàng qua Context API để không mất dữ liệu khi chuyển trang hay tải lại.",
  },
];

const COMMITMENTS = [
  "Thông tin sản phẩm, giá bán và trạng thái còn hàng/hết hàng hiển thị minh bạch.",
  "Hỗ trợ tư vấn cấu hình, chọn linh kiện và giải đáp thắc mắc nhanh chóng.",
  "Giao diện tối ưu trên cả máy tính và thiết bị di động.",
];

export default function AboutPage() {
  return (
    <section className="container about-page">
      <div className="about-hero">
        <span className="about-hero__badge">101Store PC &amp; Tech</span>
        <h1 className="about-hero__title">Giới thiệu 101Store</h1>
        <p className="about-hero__lead">
          101Store là cửa hàng trực tuyến chuyên cung cấp linh kiện máy tính,
          thiết bị điện tử và phụ kiện công nghệ dành cho học tập, làm việc và
          giải trí. Dự án được xây dựng bằng React, TypeScript và React Router
          trong khuôn khổ môn Công nghệ lập trình hiện đại.
        </p>

        <div className="about-hero__actions">
          <Link to="/" className="btn about-btn--primary">
            Khám phá sản phẩm
          </Link>
          <Link to="/cart" className="btn about-btn--secondary">
            Xem giỏ hàng
          </Link>
        </div>
      </div>

      <div className="about-grid">
        {HIGHLIGHTS.map((item) => (
          <article key={item.title} className="about-card">
            <h2 className="about-card__title">{item.title}</h2>
            <p className="about-card__desc">{item.desc}</p>
          </article>
        ))}
      </div>

      <div className="about-panel">
        <div className="about-panel__col">
          <h2 className="about-section-title">Cam kết của 101Store</h2>
          <ul className="about-list">
            {COMMITMENTS.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>

        <div className="about-panel__col about-contact-box">
          <h2 className="about-section-title">Liên hệ &amp; hỗ trợ</h2>
          <p className="about-contact-box__text">
            Cần hỗ trợ chọn linh kiện hoặc kiểm tra thông tin sản phẩm? Liên hệ
            với chúng tôi qua các kênh dưới đây:
          </p>
          <ul className="about-contact-list">
            <li>
              <strong>Hotline:</strong> <a href="tel:19000000">1900 0000</a>
            </li>
            <li>
              <strong>Email:</strong>{" "}
              <a href="mailto:hotro@101store.vn">hotro@101store.vn</a>
            </li>
            <li>
              <strong>Giờ hỗ trợ:</strong> 08:00 – 21:00 (Thứ 2 – Chủ nhật)
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}