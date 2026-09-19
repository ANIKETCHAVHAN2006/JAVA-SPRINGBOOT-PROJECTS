import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import API from "../axios";
import AppContext from "../Context/Context";

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, removeFromCart, refreshData, showToast } = useContext(AppContext);

  const [product, setProduct] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await API.get(`/products/${id}`);
        setProduct(response.data);

        // Try to fetch image blob
        try {
          const imgResponse = await API.get(`/products/${id}/image`, {
            responseType: "blob",
          });
          const url = URL.createObjectURL(imgResponse.data);
          setImageSrc(url);
        } catch {
          if (response.data.imageUrl) {
            setImageSrc(response.data.imageUrl);
          } else {
            setImageSrc(null);
          }
        }

        setError("");
      } catch (err) {
        console.error("Error fetching product:", err);
        setError("Product not found or unavailable.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await API.delete(`/products/${id}`);
      removeFromCart(Number(id));
      showToast("Product deleted successfully", "info");
      refreshData();
      navigate("/");
    } catch (err) {
      console.error("Error deleting product:", err);
      showToast("Failed to delete product", "error");
    }
  };

  if (loading) {
    return (
      <div className="container text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-warning shadow-sm rounded-4 d-inline-block p-4">
          <i className="bi bi-exclamation-triangle-fill fs-2 mb-2 d-block"></i>
          <h4>{error || "Product Not Found"}</h4>
          <Link to="/" className="btn btn-primary rounded-pill mt-3 px-4">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isAvailable = product.quantity > 0;

  return (
    <div className="container py-5">
      <Link to="/" className="btn btn-outline-secondary rounded-pill mb-4 px-3">
        <i className="bi bi-arrow-left me-1"></i> Back to Products
      </Link>

      <div className="card border-0 shadow-sm rounded-4 overflow-hidden p-4">
        <div className="row g-4 align-items-center">
          {/* Product Image Display */}
          <div className="col-md-5 text-center bg-light rounded-4 p-4 d-flex align-items-center justify-content-center" style={{ minHeight: "300px" }}>
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={product.name}
                className="img-fluid rounded-3 shadow-sm"
                style={{ maxHeight: "280px", objectFit: "contain" }}
              />
            ) : (
              <div className="text-center py-4">
                <i className="bi bi-box-seam display-1 text-primary mb-3 d-block"></i>
                <span className="badge bg-primary rounded-pill px-3 py-2 fs-6">
                  {product.category || "Electronics"}
                </span>
              </div>
            )}
          </div>

          {/* Product Details & Actions */}
          <div className="col-md-7">
            <span className="badge bg-secondary mb-2 px-3 py-2 rounded-pill">
              {product.category || "General"}
            </span>

            <h2 className="fw-bold mb-2">{product.name}</h2>
            <p className="lead text-muted mb-4">{product.description || "No description provided."}</p>

            <div className="d-flex align-items-center gap-3 mb-4">
              <span className="display-6 fw-bold text-primary">${product.price}</span>
              <span className={`badge px-3 py-2 rounded-pill fs-6 ${isAvailable ? "bg-success" : "bg-danger"}`}>
                {isAvailable ? `In Stock (${product.quantity} remaining)` : "Out of Stock"}
              </span>
            </div>

            <div className="d-flex flex-wrap gap-3 pt-3 border-top">
              <button
                className={`btn btn-lg rounded-pill px-4 fw-semibold ${
                  isAvailable ? "btn-primary shadow" : "btn-secondary disabled"
                }`}
                onClick={() => addToCart(product)}
                disabled={!isAvailable}
              >
                <i className="bi bi-cart-plus me-2"></i> Add to Cart
              </button>

              <Link
                to={`/edit_product/${product.id}`}
                className="btn btn-lg btn-outline-primary rounded-pill px-4"
              >
                <i className="bi bi-pencil me-2"></i> Edit Product
              </Link>

              <button
                className="btn btn-lg btn-outline-danger rounded-pill px-4"
                onClick={handleDelete}
              >
                <i className="bi bi-trash me-2"></i> Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
