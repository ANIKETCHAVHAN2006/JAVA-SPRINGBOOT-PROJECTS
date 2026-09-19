import React, { useState, useContext } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import API from "../axios";
import AppContext from "../Context/Context";

const CheckoutPopup = ({ show, handleClose, cartItems, totalPrice, onOrderSuccess }) => {
  const { clearCart, showToast } = useContext(AppContext);
  const [loading, setLoading] = useState(false);
  const [customer, setCustomer] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "9876543210",
    address: "123 Main St, Tech City",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomer({ ...customer, [name]: value });
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!cartItems.length) return;

    try {
      setLoading(true);

      // Step 1: Create customer record
      let customerId = 1;
      try {
        const custResponse = await API.post("/customers", customer);
        customerId = custResponse.data.id;
      } catch (custError) {
        console.warn("Using default customer ID 1 due to customer creation response:", custError);
      }

      // Step 2: Build product ID list
      const productIds = [];
      cartItems.forEach((item) => {
        for (let i = 0; i < item.quantity; i++) {
          productIds.push(item.id);
        }
      });

      // Step 3: Call POST /api/orders
      const orderPayload = {
        customerId: customerId,
        productIds: productIds,
        status: "PENDING",
      };

      const orderResponse = await API.post("/orders", orderPayload);
      console.log("Order created successfully:", orderResponse.data);

      showToast(`🎉 Order #${orderResponse.data.id} placed successfully!`, "success");
      clearCart();
      if (onOrderSuccess) onOrderSuccess();
      handleClose();
    } catch (error) {
      console.error("Error creating order:", error);
      showToast(error.response?.data?.message || "Failed to place order. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered backdrop="static" className="rounded-4 overflow-hidden">
      <Modal.Header closeButton className="border-0 bg-primary text-white p-4">
        <Modal.Title className="fw-bold">
          <i className="bi bi-shield-check me-2"></i> Complete Order Checkout
        </Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmitOrder}>
        <Modal.Body className="p-4">
          <h6 className="fw-bold text-muted text-uppercase small mb-3">Order Summary</h6>
          <div className="bg-light p-3 rounded-3 mb-4">
            <ul className="list-group list-group-flush bg-transparent mb-2">
              {cartItems.map((item) => (
                <li key={item.id} className="list-group-item d-flex justify-content-between px-0 bg-transparent py-1">
                  <span className="small">
                    {item.name} <strong className="text-primary">x{item.quantity}</strong>
                  </span>
                  <span className="fw-semibold small">${item.price * item.quantity}</span>
                </li>
              ))}
            </ul>
            <div className="d-flex justify-content-between align-items-center pt-2 border-top">
              <span className="fw-bold">Total Amount:</span>
              <span className="fs-5 fw-bold text-success">${totalPrice}</span>
            </div>
          </div>

          <h6 className="fw-bold text-muted text-uppercase small mb-3">Customer Information</h6>
          <div className="row g-3">
            <div className="col-12">
              <Form.Label className="small fw-medium mb-1">Full Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={customer.name}
                onChange={handleInputChange}
                required
                className="shadow-none"
              />
            </div>
            <div className="col-md-6">
              <Form.Label className="small fw-medium mb-1">Email Address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={customer.email}
                onChange={handleInputChange}
                required
                className="shadow-none"
              />
            </div>
            <div className="col-md-6">
              <Form.Label className="small fw-medium mb-1">Phone Number</Form.Label>
              <Form.Control
                type="text"
                name="phone"
                value={customer.phone}
                onChange={handleInputChange}
                className="shadow-none"
              />
            </div>
            <div className="col-12">
              <Form.Label className="small fw-medium mb-1">Delivery Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="address"
                value={customer.address}
                onChange={handleInputChange}
                className="shadow-none"
              />
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer className="border-0 p-4 pt-0">
          <Button variant="secondary" onClick={handleClose} disabled={loading} className="rounded-pill px-4">
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={loading} className="rounded-pill px-4 shadow">
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Placing Order...
              </>
            ) : (
              <>
                <i className="bi bi-check2-circle me-1"></i> Confirm & Place Order
              </>
            )}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default CheckoutPopup;
