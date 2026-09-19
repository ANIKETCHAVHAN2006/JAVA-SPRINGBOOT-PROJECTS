import API from "../axios";
import React, { useState, useEffect, createContext } from "react";

const AppContext = createContext({
  data: [],
  isError: "",
  cart: [],
  addToCart: (product) => {},
  removeFromCart: (productId) => {},
  clearCart: () => {},
  refreshData: () => {},
  toastMessage: null,
  showToast: (msg, type) => {},
});

export const AppProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [isError, setIsError] = useState("");
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const addToCart = (product) => {
    const existingIndex = cart.findIndex((item) => item.id === product.id);
    let updatedCart;
    if (existingIndex !== -1) {
      updatedCart = cart.map((item, index) =>
        index === existingIndex
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    showToast(`Added "${product.name}" to cart!`, "success");
  };

  const removeFromCart = (productId) => {
    const updatedCart = cart.filter((item) => item.id !== productId);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    showToast("Item removed from cart", "info");
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  const refreshData = async () => {
    try {
      const response = await API.get("/products");
      setData(response.data);
      setIsError("");
    } catch (error) {
      console.error("Error fetching products:", error);
      setIsError(error.message || "Failed to connect to backend server");
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <AppContext.Provider
      value={{
        data,
        isError,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        refreshData,
        toast,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div
          className={`custom-toast toast-${toast.type} position-fixed bottom-0 end-0 m-4 p-3 rounded shadow text-white`}
          style={{ zIndex: 9999, minWidth: "250px", backgroundColor: toast.type === "error" ? "#dc3545" : toast.type === "info" ? "#0dcaf0" : "#198754" }}
        >
          <div className="d-flex align-items-center justify-content-between">
            <span>
              <i className={`bi bi-${toast.type === "error" ? "exclamation-triangle" : toast.type === "info" ? "info-circle" : "check-circle"}-fill me-2`}></i>
              {toast.message}
            </span>
            <button
              type="button"
              className="btn-close btn-close-white ms-3"
              onClick={() => setToast(null)}
            ></button>
          </div>
        </div>
      )}
    </AppContext.Provider>
  );
};

export default AppContext;