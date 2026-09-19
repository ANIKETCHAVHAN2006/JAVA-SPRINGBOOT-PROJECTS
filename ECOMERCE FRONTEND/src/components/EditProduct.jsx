import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import API from "../axios";
import AppContext from "../Context/Context";

const EditProduct = () => {
  const { id } = useParams();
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
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await API.get(`/products/${id}`);
        setProduct({
          name: response.data.name || "",
          description: response.data.description || "",
          price: response.data.price || "",
          quantity: response.data.quantity || "",
          category: response.data.category || "Electronics",
          imageUrl: response.data.imageUrl || "",
        });
      } catch (err) {
        console.error("Error fetching product for edit:", err);
        showToast("Product not found.", "error");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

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
      setSaving(true);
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

        await axios.put(`http://localhost:8080/api/products/${id}`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      } else {
        // Send regular JSON
        await axios.put(`http://localhost:8080/api/products/${id}`, productData, {
          headers: {
            "Content-Type": "application/json",
          },
        });
      }

      showToast(`Product "${product.name}" updated successfully!`, "success");
      await refreshData();
      navigate(`/product/${id}`);
    } catch (error) {
      console.error("Error updating product:", error);
      showToast(
        error.response?.data?.message || "Failed to update product.",
        "error"
      );
    } finally {
      setSaving(false);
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

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
            <h3 className="fw-bold mb-1 text-primary">
              <i className="bi bi-pencil-square me-2"></i> Edit Product #{id}
            </h3>
            <p className="text-muted small mb-4">Update product parameters, stock level, or replace the image.</p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-medium">Product Name *</label>
                <input
                  type="text"
                  name="name"
                  className="form-control rounded-3 shadow-none"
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

              {/* Replace Image File */}
              <div className="mb-3">
                <label className="form-label fw-medium">Replace Image File</label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control rounded-3 shadow-none"
                  onChange={handleImageChange}
                />
                <span className="form-text text-muted small">Choose a file to replace existing image.</span>
              </div>

              <div className="mb-4">
                <label className="form-label fw-medium">Image URL (Optional)</label>
                <input
                  type="url"
                  name="imageUrl"
                  className="form-control rounded-3 shadow-none"
                  value={product.imageUrl}
                  onChange={handleChange}
                />
              </div>

              <div className="d-flex gap-3">
                <button
                  type="button"
                  className="btn btn-outline-secondary rounded-pill w-50 py-2"
                  onClick={() => navigate(`/product/${id}`)}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary rounded-pill w-50 py-2 shadow fw-semibold"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Saving Changes...
                    </>
                  ) : (
                    "Update Product"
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

export default EditProduct;
