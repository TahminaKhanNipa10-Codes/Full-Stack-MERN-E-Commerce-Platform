import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import {
  FiArrowRight,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiHeadphones,
} from "react-icons/fi";
import ProductCard from "../../components/product/ProductCard";
import { Product, Category } from "../../types";
import API from "../../utils/api";
import "./HomePage.css";

interface HeroSlide {
  bg: string;
  title: string;
  subtitle: string;
  cta: string;
  link: string;
}

interface Feature {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const heroSlides: HeroSlide[] = [
  {
    bg: "linear-gradient(120deg,#191614 0%,#30251f 55%,#5a3a2b 100%)",
    title: "Signature Perfumes for Every Mood",
    subtitle:
      "Explore curated blends crafted from floral, woody, amber, and citrus accords.",
    cta: "Explore Collection",
    link: "/products",
  },
  {
    bg: "linear-gradient(120deg,#261913 0%,#5a3a2b 48%,#cf9f7a 100%)",
    title: "New Season Scent Edit",
    subtitle:
      "Fresh arrivals chosen for warm days, evening elegance, and everyday luxury.",
    cta: "Shop New Arrivals",
    link: "/products?sort=newest",
  },
  {
    bg: "linear-gradient(120deg,#1d1a17 0%,#423228 50%,#8f5a3c 100%)",
    title: "Gift-worthy Fragrance Sets",
    subtitle:
      "Premium perfume sets and travel sizes designed for thoughtful gifting.",
    cta: "Browse Gift Sets",
    link: "/products?featured=true",
  },
];

const features: Feature[] = [
  {
    icon: <FiTruck />,
    title: "Fast Delivery",
    desc: "Free shipping from BDT 1000",
  },
  {
    icon: <FiShield />,
    title: "Authenticity Guaranteed",
    desc: "100% original fragrance products",
  },
  {
    icon: <FiRefreshCw />,
    title: "Easy Returns",
    desc: "Simple 7-day return policy",
  },
  {
    icon: <FiHeadphones />,
    title: "Scent Concierge",
    desc: "Personal fragrance guidance",
  },
];

const HomePage: React.FC = () => {
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [t, f, c, n] = await Promise.all([
          API.get("/products/trending"),
          API.get("/products?featured=true&limit=8"),
          API.get("/categories"),
          API.get("/products?sort=newest&limit=8"),
        ]);
        setTrendingProducts(t.data.products);
        setFeaturedProducts(f.data.products);
        setCategories(c.data.categories.slice(0, 8));
        setNewArrivals(n.data.products);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4300,
    pauseOnHover: true,
    arrows: true,
  };

  if (loading) {
    return (
      <div className="page-loader">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="home-page">
      <section className="hero-section">
        <Slider {...sliderSettings}>
          {heroSlides.map((slide, i) => (
            <div key={i}>
              <div className="hero-slide" style={{ background: slide.bg }}>
                <div className="container">
                  <div className="hero-content">
                    <p className="hero-eyebrow">ScentLux Atelier</p>
                    <h1 className="hero-title">{slide.title}</h1>
                    <p className="hero-subtitle">{slide.subtitle}</p>
                    <Link to={slide.link} className="btn btn-lg hero-btn">
                      {slide.cta} <FiArrowRight />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-item">
                <div className="feature-icon">{f.icon}</div>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {categories.length > 0 && (
        <section className="section categories-section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Shop by Fragrance Type</h2>
                <p className="section-subtitle">
                  Choose your scent family and find your next signature.
                </p>
              </div>
              <Link to="/products" className="btn btn-outline">
                View All <FiArrowRight />
              </Link>
            </div>
            <div className="categories-grid">
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  to={`/products?category=${cat._id}`}
                  className="category-card"
                >
                  <div className="category-icon">
                    {cat.image ? <img src={cat.image} alt={cat.name} /> : <span />}
                  </div>
                  <h4>{cat.name}</h4>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {trendingProducts.length > 0 && (
        <section className="section products-section trending">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Trending Scents</h2>
                <p className="section-subtitle">Most loved this week.</p>
              </div>
              <Link to="/products?trending=true" className="btn btn-outline">
                View All <FiArrowRight />
              </Link>
            </div>
            <div className="grid grid-4">
              {trendingProducts.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="promo-banner">
        <div className="container">
          <div className="promo-inner">
            <div className="promo-text">
              <h2>First Purchase Offer</h2>
              <p>
                Get 20% off your first order with code <strong>SCENT20</strong>
              </p>
              <Link to="/products" className="btn btn-lg btn-outline">
                Shop Now <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <section className="section products-section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Featured Picks</h2>
                <p className="section-subtitle">
                  Curated by our in-house perfume team.
                </p>
              </div>
              <Link to="/products?featured=true" className="btn btn-outline">
                View All <FiArrowRight />
              </Link>
            </div>
            <div className="grid grid-4">
              {featuredProducts.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {newArrivals.length > 0 && (
        <section className="section products-section new-arrivals">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Fresh Arrivals</h2>
                <p className="section-subtitle">
                  Recently added perfumes and sets.
                </p>
              </div>
              <Link to="/products?sort=newest" className="btn btn-outline">
                View All <FiArrowRight />
              </Link>
            </div>
            <div className="grid grid-4">
              {newArrivals.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
