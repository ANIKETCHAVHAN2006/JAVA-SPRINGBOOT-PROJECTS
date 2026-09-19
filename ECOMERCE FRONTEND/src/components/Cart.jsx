import React, { useContext, useState } from "react";
import AppContext from "../Context/Context";
import CheckoutPopup from "./CheckoutPopup.jsx";
import { Link, useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, addToCart, showToast } = useContext(AppContext);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (acc, item) => acc + (item.price || 0) * (item.quantity || 1),
    0
  );

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      // update cart quantity manually
      const updatedCart = cart.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i
      );
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      window.dispatchEvent(new Event("storage"));
    } else {
      removeFromCart(item.id);
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h2 className="fw-bold mb-0">
          <i className="bi bi-bag-check me-2 text-primary"></i> Your Shopping Cart
        </h2>
        {cart.length > 0 && (
          <span className="badge bg-primary rounded-pill px-3 py-2 fs-6">
            {cart.reduce((sum, item) => sum + item.quantity, 0)} Items
          </span>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-5 bg-white rounded-4 shadow-sm p-4">
          <i className="bi bi-cart-x display-1 text-muted opacity-50 mb-3 d-block"></i>
          <h4 className="fw-bold text-muted">Your Cart is Empty</h4>
          <p className="text-secondary mb-4">Looks like you haven't added any products to your cart yet.</p>
          <Link to="/" className="btn btn-primary rounded-pill px-4 py-2 shadow-sm">
            <i className="bi bi-arrow-left me-2"></i> Explore Products
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {/* Cart Items List */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div className="card-body p-0">
                <ul className="list-group list-group-flush">
                  {cart.map((item) => (
                    <li key={item.id} className="list-group-item p-3 p-md-4">
                      <div className="row align-items-center g-3">
                        <div className="col-auto">
                          <div className="bg-light rounded-3 p-2 text-center" style={{ width: "70px", height: "70px" }}>
                            <i className="bi bi-box-seam fs-2 text-primary"></i>
                          </div>
                        </div>

                        <div className="col">
                          <h6 className="fw-bold mb-1 text-truncate">{item.name}</h6>
                          <span className="badge bg-light text-secondary border me-2">{item.category || "General"}</span>
                          <span className="text-primary fw-bold">${item.price}</span>
                        </div>

                        {/* Quantity Controls */}
                        <div className="col-auto">
                          <div className="d-flex align-items-center border rounded-pill p-1 bg-light">
                            <button
                              className="btn btn-sm btn-link text-dark p-0 px-2 text-decoration-none"
                              onClick={() => handleDecrease(item)}
                            >
                              <i className="bi bi-dash-lg"></i>
                            </button>
                            <span className="fw-bold px-2">{item.quantity}</span>
                            <button
                              className="btn btn-sm btn-link text-dark p-0 px-2 text-decoration-none"
                              onClick={() => addToCart(item)}
                            >
                              <i className="bi bi-plus-lg"></i>
                            </button>
                          </div>
                        </div>

                        {/* Item Total */}
                        <div className="col-auto text-end" style={{ minWidth: "90px" }}>
                          <span className="fw-bold text-dark fs-6">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>

                        {/* Remove Action */}
                        <div className="col-auto">
                          <button
                            className="btn btn-sm btn-outline-danger border-0 rounded-circle p-2"
                            onClick={() => removeFromCart(item.id)}
                            title="Remove Item"
                          >
                            <i className="bi bi-trash fs-6"></i>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Order Summary Card */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 p-4 sticky-top" style={{ top: "90px" }}>
              <h5 className="fw-bold mb-3">Summary</h5>
              <div className="d-flex justify-content-between mb-2 text-secondary">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2 text-secondary">
                <span>Shipping</span>
                <span className="text-success fw-semibold">FREE</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-4 fs-5 fw-bold text-dark">
                <span>Total</span>
                <span className="text-primary">${totalPrice.toFixed(2)}</span>
              </div>

              <button
                className="btn btn-primary btn-lg w-100 rounded-pill shadow-sm fw-semibold"
                onClick={() => setShowModal(true)}
              >
                Proceed to Checkout <i className="bi bi-arrow-right ms-2"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      <CheckoutPopup
        show={showModal}
        handleClose={() => setShowModal(false)}
        cartItems={cart}
        totalPrice={totalPrice}
        onOrderSuccess={() => {
          navigate("/orders");
        }}
      />
    </div>
  );
};

export default Cart;
