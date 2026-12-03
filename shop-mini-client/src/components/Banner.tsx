import { useEffect, useMemo, useState } from "react";

export type BannerSlide = {
  src: string;
  alt: string;
};

type BannerProps = {
  images?: BannerSlide[];
  onCtaClick?: () => void;
  autoPlayMs?: number;
};

const FALLBACK_BANNER_SRC =
  "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1400&q=80";

const DEFAULT_BANNERS: BannerSlide[] = [
  {
    src: "/images/Banner/101store.png",
    alt: "101Store PC Store - Linh kiện máy tính chính hãng",
  },
  {
    src: "/images/Banner/rtx5090.png",
    alt: "Card đồ họa RTX 5090 - Hiệu năng vượt trội cho game thủ",
  },
  {
    src: "/images/Banner/tainghekoday.png",
    alt: "Tai nghe không dây Bluetooth - Âm thanh chất lượng cao",
  },
  {
    src: "/images/Banner/ghegameing.png",
    alt: "Ghế gaming cao cấp - Tư thế ngồi thoải mái cho game thủ",
  },
  {
    src: "/images/Banner/tainghemeo.png",
    alt: "Tai nghe mèo - Tai nghe độc đáo cho game thủ yêu mèo",
  },
];

export default function Banner({
  images,
  onCtaClick,
  autoPlayMs = 4500,
}: BannerProps) {
  const slides = useMemo(
    () => (images && images.length > 0 ? images : DEFAULT_BANNERS),
    [images]
  );

  const total = slides.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [imgSrc, setImgSrc] = useState(slides[0].src);

  const safeIndex = activeIndex >= total ? 0 : activeIndex;
  const currentSlide = slides[safeIndex] ?? slides[0];

  useEffect(() => {
    setImgSrc(currentSlide.src);
  }, [currentSlide.src]);

  useEffect(() => {
    if (paused || total <= 1 || autoPlayMs <= 0) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, autoPlayMs);
    return () => window.clearInterval(timer);
  }, [paused, total, autoPlayMs]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleBuyNow = () => {
    if (onCtaClick) {
      onCtaClick();
      return;
    }
    const section = document.getElementById("products-section");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  const handleImgError = () => {
    if (imgSrc !== FALLBACK_BANNER_SRC) {
      setImgSrc(FALLBACK_BANNER_SRC);
    }
  };

  return (
    <section
      className="hero-banner"
      aria-label="Banner 101 PC Store"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <img
        src={imgSrc}
        alt={currentSlide.alt}
        className="hero-banner__img"
        onError={handleImgError}
      />

      <button
        type="button"
        className="hero-banner__cta-hotspot"
        onClick={handleBuyNow}
        aria-label="Mua ngay sản phẩm"
      />

      {total > 1 && (
        <>
          <button
            type="button"
            className="hero-banner__arrow hero-banner__arrow--prev"
            onClick={handlePrev}
            aria-label="Banner trước"
          >
            ‹
          </button>

          <button
            type="button"
            className="hero-banner__arrow hero-banner__arrow--next"
            onClick={handleNext}
            aria-label="Banner tiếp theo"
          >
            ›
          </button>

          <div className="hero-banner__dots" role="tablist" aria-label="Chọn banner">
            {slides.map((slide, idx) => (
              <button
                key={`${slide.src}-${idx}`}
                type="button"
                role="tab"
                aria-selected={idx === safeIndex}
                aria-label={`Chuyển đến banner ${idx + 1}`}
                className={`hero-banner__dot ${idx === safeIndex ? "is-active" : ""}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}