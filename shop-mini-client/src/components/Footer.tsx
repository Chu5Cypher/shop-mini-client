import { Link } from "react-router";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              101Store
            </Link>
            <p className="footer__desc">
              Linh kiện máy tính, thiết bị điện tử và phụ kiện chính hãng với
              trải nghiệm mua sắm nhanh gọn, minh bạch.
            </p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Khám phá</h3>
            <ul className="footer__links">
              <li>
                <Link to="/">Trang chủ</Link>
              </li>
              <li>
                <Link to="/about">Giới thiệu</Link>
              </li>
              <li>
                <Link to="/cart">Giỏ hàng</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Hỗ trợ</h3>
            <ul className="footer__contact">
              <li>
                <span>Hotline:</span>{" "}
                <a href="tel:19000000">1900 0000</a>
              </li>
              <li>
                <span>Email:</span>{" "}
                <a href="mailto:hotro@101store.vn">hotro@101store.vn</a>
              </li>
              <li>
                <span>Giờ làm việc:</span> 08:00 – 21:00 (Hằng ngày)
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} 101Store · Bài tập môn Công nghệ lập trình hiện đại
          </p>
          <p className="footer__note">React · TypeScript · React Router</p>
        </div>
      </div>
    </footer>
  );
}