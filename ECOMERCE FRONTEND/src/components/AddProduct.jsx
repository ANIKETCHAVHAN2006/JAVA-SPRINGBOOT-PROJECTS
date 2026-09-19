import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AppContext from "../Context/Context";

const AddProduct = () => {
  const navigate = useNavigate();
  const { refreshData, showToast } = useContext(AppContext);

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    category: "Electronics",
    imageUrl: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const productData = {
        name: product.name,
        description: product.description,
        price: parseFloat(product.price),
        quantity: parseInt(product.quantity, 10),
        category: product.category,
        imageUrl: product.imageUrl || null,
      };

      if (imageFile) {
        // Send multipart form-data
        const formData = new FormData();
        formData.append("imageFile", imageFile);
        formData.append(
          "product",
          new Blob([JSON.stringify(productData)], { type: "application/json" })
        );

        await axios.post("http://localhost:8080/api/products", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      } else {
        // Send regular JSON
        await axios.post("http://localhost:8080/api/products", productData, {
          headers: {
            "Content-Type": "application/json",
          },
        });
      }

      showToast(`Product "${product.name}" added successfully!`, "success");
      await refreshData();
      navigate("/");
    } catch (error) {
      console.error("Error adding product:", error);
      showToast(
        error.response?.data?.message || "Failed to add product. Please check form inputs.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
            <h3 className="fw-bold mb-1 text-primary">
              <i className="bi bi-plus-circle-fill me-2"></i> Add New Product
            </h3>
            <p className="text-muted small mb-4">Add a new item to your store with optional image upload.</p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-medium">Product Name *</label>
                <input
                  type="text"
                  name="name"
                  className="form-control rounded-3 shadow-none"
                  placeholder="e.g. Wireless Gaming Headset"
                  value={product.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">Description</label>
                <textarea
                  name="description"
                  rows="3"
                  className="form-control rounded-3 shadow-none"
                  placeholder="Key details, features, and specifications..."
                  value={product.description}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label fw-medium">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    name="price"
                    className="form-control rounded-3 shadow-none"
                    placeholder="e.g. 79.99"
                    value={product.price}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-medium">Stock Quantity *</label>
                  <input
                    type="number"
                    min="0"
                    name="quantity"
                    className="form-control rounded-3 shadow-none"
                    placeholder="e.g. 25"
                    value={product.quantity}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">Category *</label>
                <select
                  name="category"
                  className="form-select rounded-3 shadow-none"
                  value={product.category}
                  onChange={handleChange}
                  required
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Audio">Audio</option>
                  <option value="Wearables">Wearables</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Laptop">Laptop</option>
                  <option value="Headphone">Headphone</option>
                  <option value="Mobile">Mobile</option>
                  <option value="Fashion">Fashion</option>
                </select>
              </div>

              {/* Upload Image File */}
              <div className="mb-3">
                <label className="form-label fw-medium">Upload Image File</label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control rounded-3 shadow-none"
                  onChange={handleImageChange}
                />
                <span className="form-text text-muted small">Upload an image file (PNG, JPG, WEBP).</span>
              </div>

              {/* Optional Image URL */}
              <div className="mb-4">
                <label className="form-label fw-medium">Or Image URL (Optional)</label>
                <input
                  type="url"
                  name="imageUrl"
                  className="form-control rounded-3 shadow-none"
                  placeholder="https://example.com/image.jpg"
                  value={product.imageUrl}
                  onChange={handleChange}
                />
              </div>

              <div className="d-flex gap-3">
                <button
                  type="button"
                  className="btn btn-outline-secondary rounded-pill w-50 py-2"
                  onClick={() => navigate("/")}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary rounded-pill w-50 py-2 shadow fw-semibold"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Saving...
                    </>
                  ) : (
                    "Save Product"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
