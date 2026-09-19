import React, { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AppContext from "../Context/Context";
import API from "../axios";

const Navbar = ({ onSelectCategory }) => {
  const { cart } = useContext(AppContext);

  const getInitialTheme = () => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme ? storedTheme : "light-theme";
  };

  const [theme, setTheme] = useState(getInitialTheme());
  const [input, setInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [noResults, setNoResults] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const navigate = useNavigate();

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleChange = async (value) => {
    setInput(value);
    if (value.trim().length >= 1) {
      setShowSearchResults(true);
      try {
        const response = await API.get(`/products/search?name=${encodeURIComponent(value)}`);
        setSearchResults(response.data);
        setNoResults(response.data.length === 0);
      } catch (error) {
        console.error("Error searching products:", error);
      }
    } else {
      setShowSearchResults(false);
      setSearchResults([]);
      setNoResults(false);
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark-theme" ? "light-theme" : "dark-theme";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const categories = [
    "All",
    "Electronics",
    "Audio",
    "Wearables",
    "Accessories",
    "Laptop",
    "Headphone",
    "Mobile",
    "Fashion",
  ];

  return (
    <header className="sticky-top shadow-sm">
      <nav className={`navbar navbar-expand-lg ${theme === "dark-theme" ? "navbar-dark bg-dark" : "navbar-light bg-white"} transition-all`}>
        <div className="container">
          {/* Brand Logo & Name */}
          <Link className="navbar-brand d-flex align-items-center fw-bold fs-4 text-primary" to="/">
            <i className="bi bi-bag-check-fill me-2 fs-3 text-gradient"></i>
            <span className="brand-text">Electro<span className="text-secondary">Mart</span></span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            {/* Nav links */}
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 fw-medium">
              <li className="nav-item">
                <Link className="nav-link active" to="/">
                  <i className="bi bi-house-door me-1"></i> Home
                </Link>
              </li>

              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="bi bi-grid me-1"></i> Categories
                </a>
                <ul className="dropdown-menu shadow border-0 rounded-3">
                  {categories.map((cat) => (
                    <li key={cat}>
                      <button
                        className="dropdown-item py-2"
                        onClick={() => {
                          onSelectCategory(cat === "All" ? "" : cat);
                          navigate("/");
                        }}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/add_product">
                  <i className="bi bi-plus-circle me-1"></i> Add Product
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/orders">
                  <i className="bi bi-receipt me-1"></i> My Orders
                </Link>
              </li>
            </ul>

            {/* Search Bar */}
            <div className="position-relative me-3 search-container" style={{ minWidth: "250px" }}>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0">
                  <i className="bi bi-search text-muted"></i>
                </span>
                <input
                  className="form-control border-start-0 ps-0 shadow-none"
                  type="search"
                  placeholder="Search products..."
                  value={input}
                  onChange={(e) => handleChange(e.target.value)}
                  onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
                />
              </div>

              {/* Search dropdown results */}
              {showSearchResults && (
                <ul className="list-group position-absolute w-100 shadow border-0 mt-1 z-3 rounded-3 overflow-hidden">
                  {searchResults.length > 0 ? (
                    searchResults.map((result) => (
                      <li key={result.id} className="list-group-item list-group-item-action p-2">
                        <Link
                          to={`/product/${result.id}`}
                          className="text-decoration-none d-flex align-items-center justify-content-between text-dark"
                          onClick={() => setShowSearchResults(false)}
                        >
                          <span className="fw-medium">{result.name}</span>
                          <span className="badge bg-primary rounded-pill">${result.price}</span>
                        </Link>
                      </li>
                    ))
                  ) : (
                    noResults && (
                      <li className="list-group-item text-muted text-center p-2 small">
                        No product found
                      </li>
                    )
                  )}
                </ul>
              )}
            </div>

            {/* Actions: Theme Toggle & Cart */}
            <div className="d-flex align-items-center gap-2">
              <button
                className="btn btn-outline-secondary border-0 rounded-circle p-2 d-flex align-items-center justify-content-center"
                style={{ width: "40px", height: "40px" }}
                onClick={toggleTheme}
                title="Toggle Dark/Light Mode"
              >
                {theme === "dark-theme" ? (
                  <i className="bi bi-sun-fill text-warning fs-5"></i>
                ) : (
                  <i className="bi bi-moon-stars-fill text-dark fs-5"></i>
                )}
              </button>

              <Link to="/cart" className="btn btn-primary d-flex align-items-center gap-2 px-3 py-2 rounded-pill shadow-sm">
                <i className="bi bi-cart-fill fs-6"></i>
                <span>Cart</span>
                {totalCartCount > 0 && (
                  <span className="badge bg-white text-primary rounded-circle px-2 py-1 ms-1">
                    {totalCartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
