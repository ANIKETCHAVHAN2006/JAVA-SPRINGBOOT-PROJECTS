import React, { useEffect, useState, useContext } from "react";
import API from "../axios";
import AppContext from "../Context/Context";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { showToast } = useContext(AppContext);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await API.get("/orders");
      setOrders(response.data);
      setError("");
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError("Failed to load orders from backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await API.put(`/orders/${orderId}/status?status=${newStatus}`);
      showToast(`Order #${orderId} status updated to ${newStatus}`, "success");
      fetchOrders();
    } catch (err) {
      console.error("Error updating order status:", err);
      showToast("Failed to update status", "error");
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (!window.confirm(`Are you sure you want to delete Order #${orderId}?`)) return;
    try {
      await API.delete(`/orders/${orderId}`);
      showToast(`Order #${orderId} deleted`, "info");
      fetchOrders();
    } catch (err) {
      console.error("Error deleting order:", err);
      showToast("Failed to delete order", "error");
    }
  };

  if (loading) {
    return (
      <div className="container text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Fetching orders...</p>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="fw-bold mb-1">
            <i className="bi bi-receipt me-2 text-primary"></i> Customer Orders
          </h2>
          <p className="text-muted small mb-0">Track and manage customer orders placed through the API.</p>
        </div>
        <button className="btn btn-outline-primary rounded-pill px-3" onClick={fetchOrders}>
          <i className="bi bi-arrow-clockwise me-1"></i> Refresh
        </button>
      </div>

      {error ? (
        <div className="alert alert-danger rounded-4 p-4 text-center shadow-sm">
          <i className="bi bi-exclamation-triangle-fill fs-3 mb-2 d-block"></i>
          {error}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-5 bg-light rounded-4 border-dashed">
          <i className="bi bi-cart-x display-1 text-muted opacity-50 mb-3 d-block"></i>
          <h4 className="fw-bold text-muted">No Orders Found</h4>
          <p className="text-secondary">Place an order via Cart checkout to see it listed here.</p>
        </div>
      ) : (
        <div className="row g-4">
          {orders.map((order) => {
            const isCompleted = order.status === "COMPLETED";
            const orderDateStr = order.orderDate
              ? new Date(order.orderDate).toLocaleString()
              : "Recent";

            return (
              <div key={order.id} className="col-12 col-lg-6">
                <div className="card border-0 shadow-sm rounded-4 h-100 p-4">
                  <div className="d-flex align-items-center justify-content-between mb-3 pb-3 border-bottom">
                    <div>
                      <span className="fw-bold text-primary fs-5">Order #{order.id}</span>
                      <span className="text-muted small d-block">{orderDateStr}</span>
                    </div>
                    <span
                      className={`badge px-3 py-2 rounded-pill fs-6 ${
                        isCompleted ? "bg-success" : "bg-warning text-dark"
                      }`}
                    >
                      {order.status || "PENDING"}
                    </span>
                  </div>

                  {/* Customer Info */}
                  <div className="mb-3 bg-light p-3 rounded-3">
                    <h6 className="fw-bold small text-uppercase text-muted mb-2">Customer Details</h6>
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-person-circle fs-5 text-primary"></i>
                      <div>
                        <div className="fw-semibold">{order.customer?.name || "Customer"}</div>
                        <div className="small text-muted">{order.customer?.email || "No email"}</div>
                      </div>
                    </div>
                  </div>

                  {/* Products list */}
                  <div className="mb-3 flex-grow-1">
                    <h6 className="fw-bold small text-uppercase text-muted mb-2">Purchased Items</h6>
                    <ul className="list-group list-group-flush rounded-3">
                      {order.products && order.products.length > 0 ? (
                        order.products.map((prod, idx) => (
                          <li key={idx} className="list-group-item d-flex justify-content-between align-items-center px-0 bg-transparent">
                            <span>
                              <i className="bi bi-box-seam me-2 text-secondary"></i>
                              {prod.name}
                            </span>
                            <span className="fw-medium">${prod.price}</span>
                          </li>
                        ))
                      ) : (
                        <li className="list-group-item text-muted small px-0 bg-transparent">Items details unavailable</li>
                      )}
                    </ul>
                  </div>

                  {/* Footer & Actions */}
                  <div className="d-flex align-items-center justify-content-between pt-3 border-top mt-auto">
                    <div>
                      <span className="text-muted small d-block">Total Amount</span>
                      <span className="fs-4 fw-bold text-success">${order.totalAmount || 0}</span>
                    </div>

                    <div className="d-flex gap-2">
                      {!isCompleted && (
                        <button
                          className="btn btn-sm btn-outline-success rounded-pill px-3"
                          onClick={() => handleUpdateStatus(order.id, "COMPLETED")}
                        >
                          <i className="bi bi-check-circle me-1"></i> Complete
                        </button>
                      )}
                      <button
                        className="btn btn-sm btn-outline-danger rounded-circle p-2"
                        onClick={() => handleDeleteOrder(order.id)}
                        title="Delete Order"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Orders;
