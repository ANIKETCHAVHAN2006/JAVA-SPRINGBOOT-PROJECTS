import React, { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AppContext from "../Context/Context";
import API from "../axios";

const getCategoryGraphic = (category, name) => {
  const cat = (category || "").toLowerCase();

  if (cat.includes("audio") || cat.includes("headphone")) {
    return (
      <svg className="product-svg-graphic" viewBox="0 0 200 160" width="100%" height="160" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="audioGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        <rect width="200" height="160" rx="12" fill="url(#audioGrad)" opacity="0.15" />
        <path d="M 60,90 A 40,40 0 0,1 140,90" fill="none" stroke="#6366f1" strokeWidth="8" strokeLinecap="round" />
        <rect x="50" y="85" width="20" height="35" rx="8" fill="#6366f1" />
        <rect x="130" y="85" width="20" height="35" rx="8" fill="#6366f1" />
      </svg>
    );
  }

  if (cat.includes("laptop")) {
    return (
      <svg className="product-svg-graphic" viewBox="0 0 200 160" width="100%" height="160" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="laptopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <rect width="200" height="160" rx="12" fill="url(#laptopGrad)" opacity="0.15" />
        <rect x="50" y="45" width="100" height="60" rx="6" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2" />
        <rect x="58" y="53" width="84" height="44" rx="2" fill="#0f172a" />
        <polygon points="40,110 160,110 170,118 30,118" fill="#94a3b8" />
      </svg>
    );
  }

  if (cat.includes("wearable") || cat.includes("watch")) {
    return (
      <svg className="product-svg-graphic" viewBox="0 0 200 160" width="100%" height="160" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="watchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>
        </defs>
        <rect width="200" height="160" rx="12" fill="url(#watchGrad)" opacity="0.15" />
        <rect x="85" y="25" width="30" height="110" rx="6" fill="#64748b" />
        <rect x="70" y="50" width="60" height="60" rx="16" fill="#ec4899" />
        <circle cx="100" cy="80" r="22" fill="#0f172a" />
      </svg>
    );
  }

  // Default
  return (
    <svg className="product-svg-graphic" viewBox="0 0 200 160" width="100%" height="160" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="defaultGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect width="200" height="160" rx="12" fill="url(#defaultGrad)" opacity="0.15" />
      <rect x="60" y="45" width="80" height="70" rx="8" fill="#3b82f6" />
    </svg>
  );
};

const ProductCardImage = ({ product }) => {
  const [imgUrl, setImgUrl] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const loadImg = async () => {
      if (product.imageData || product.imageName) {
        try {
          const res = await API.get(`/products/${product.id}/image`, { responseType: "blob" });
          if (isMounted) {
            setImgUrl(URL.createObjectURL(res.data));
            return;
          }
        } catch {
          // fallback
        }
      }
      if (product.imageUrl) {
        if (isMounted) setImgUrl(product.imageUrl);
      }
    };

    loadImg();

    return () => {
      isMounted = false;
    };
  }, [product]);

  if (imgUrl) {
    return (
      <img
        src={imgUrl}
        alt={product.name}
        className="product-card-img rounded-3"
        style={{ height: "160px", width: "100%", objectFit: "contain" }}
        onError={() => setImgUrl(null)}
      />
    );
  }

  return getCategoryGraphic(product.category, product.name);
};

const Home = ({ selectedCategory }) => {
  const { data, isError, addToCart } = useContext(AppContext);
  const [sortBy, setSortBy] = useState("default");
  const [activeCategory, setActiveCategory] = useState(selectedCategory || "All");

  const categories = [
    "All",
    "Electronics",
    "Audio",
    "Wearables",
    "Accessories",
    "Laptop",
    "Headphone",
    "Mobile",
    "Fashion"
  ];

  let filteredProducts = data;
  if (activeCategory && activeCategory !== "All") {
    filteredProducts = filteredProducts.filter(
      (p) => (p.category || "").toLowerCase() === activeCategory.toLowerCase()
    );
  }

  if (sortBy === "price-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === "name") {
    filteredProducts = [...filteredProducts].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (isError) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger d-inline-block shadow-sm p-4 rounded-4" role="alert">
          <i className="bi bi-exclamation-triangle-fill fs-2 mb-2 d-block text-danger"></i>
          <h4 className="fw-bold">Unable to Load Products</h4>
          <p className="mb-0 text-muted">Make sure the Java Spring Boot backend server is running on port 8080.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content py-4">
      {/* Hero Banner */}
      <div className="container mb-5">
        <div className="hero-banner p-4 p-md-5 rounded-4 shadow-sm text-white position-relative overflow-hidden">
          <div className="row align-items-center z-1 position-relative">
            <div className="col-lg-7">
              <span className="badge bg-light text-primary fw-semibold px-3 py-2 rounded-pill mb-3">
                🔥 Premium E-Commerce Catalog
              </span>
              <h1 className="display-5 fw-bold mb-3">Shop the Latest Tech & Accessories</h1>
              <p className="lead mb-4 opacity-90">
                Browse products, upload custom images, manage inventory, and place customer orders seamlessly.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <a href="#products-section" className="btn btn-light btn-lg fw-semibold rounded-pill px-4 shadow">
                  Explore Products <i className="bi bi-arrow-right ms-2"></i>
                </a>
              </div>
            </div>
            <div className="col-lg-5 d-none d-lg-block text-center">
              <i className="bi bi-laptop display-1 text-white opacity-75 me-3"></i>
              <i className="bi bi-headphones display-1 text-white opacity-75 me-3"></i>
              <i className="bi bi-smartwatch display-1 text-white opacity-75"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="container" id="products-section">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
          {/* Category Filter Pills */}
          <div className="d-flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`btn btn-sm rounded-pill px-3 py-2 fw-medium transition-all ${
                  activeCategory === cat
                    ? "btn-primary shadow-sm"
                    : "btn-outline-secondary border-0 bg-light text-dark"
                }`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sorting Dropdown */}
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted small fw-medium whitespace-nowrap">Sort By:</span>
            <select
              className="form-select form-select-sm rounded-3 shadow-none border-secondary-subtle"
              style={{ width: "170px" }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-box-open display-1 text-muted opacity-50 d-block mb-3"></i>
            <h4 className="fw-bold text-muted">No Products Found</h4>
            <p className="text-secondary">Try adjusting your category filter or search keywords.</p>
          </div>
        ) : (
          <div className="row g-4">
            {filteredProducts.map((product) => {
              const isAvailable = product.quantity > 0;

              return (
                <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                  <div className="card h-100 border-0 shadow-sm rounded-4 product-card overflow-hidden transition-all">
                    {/* Card Image Display */}
                    <div className="position-relative bg-light p-3 text-center rounded-top-4 overflow-hidden" style={{ minHeight: "180px" }}>
                      <span
                        className={`badge position-absolute top-0 start-0 m-3 px-2 py-1 rounded-pill ${
                          isAvailable ? "bg-success" : "bg-danger"
                        }`}
                      >
                        {isAvailable ? "In Stock" : "Out of Stock"}
                      </span>

                      <span className="badge bg-secondary position-absolute top-0 end-0 m-3 px-2 py-1 rounded-pill opacity-75">
                        {product.category || "General"}
                      </span>

                      <Link to={`/product/${product.id}`} className="text-decoration-none">
                        <ProductCardImage product={product} />
                      </Link>
                    </div>

                    {/* Card Details */}
                    <div className="card-body d-flex flex-column justify-content-between p-3">
                      <div>
                        <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
                          <h6 className="card-title fw-bold text-truncate mb-1" title={product.name}>
                            {product.name}
                          </h6>
                        </Link>
                        <p className="card-text text-muted small text-truncate-2 mb-3" style={{ minHeight: "38px" }}>
                          {product.description || "High quality product built for daily performance."}
                        </p>
                      </div>

                      <div>
                        <div className="d-flex align-items-center justify-content-between mb-3">
                          <span className="fs-5 fw-bold text-primary">${product.price}</span>
                          <span className="small text-muted">
                            <i className="bi bi-box-seam me-1"></i>
                            {product.quantity} left
                          </span>
                        </div>

                        <div className="d-flex gap-2">
                          <button
                            className={`btn w-100 rounded-pill fw-medium d-flex align-items-center justify-content-center gap-2 ${
                              isAvailable ? "btn-primary" : "btn-secondary disabled"
                            }`}
                            onClick={() => addToCart(product)}
                            disabled={!isAvailable}
                          >
                            <i className="bi bi-cart-plus"></i>
                            {isAvailable ? "Add to Cart" : "Out of Stock"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
