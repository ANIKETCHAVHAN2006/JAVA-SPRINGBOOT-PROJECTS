import "./App.css";
import React, { useState } from "react";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import AddProduct from "./components/AddProduct";
import EditProduct from "./components/EditProduct";
import Product from "./components/Product";
import Orders from "./components/Orders";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./Context/Context";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-vh-100 d-flex flex-column">
          <Navbar onSelectCategory={handleCategorySelect} />
          <main className="flex-grow-1">
            <Routes>
              <Route
                path="/"
                element={<Home selectedCategory={selectedCategory} />}
              />
              <Route path="/add_product" element={<AddProduct />} />
              <Route path="/edit_product/:id" element={<EditProduct />} />
              <Route path="/product/:id" element={<Product />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/orders" element={<Orders />} />
            </Routes>
          </main>
          <footer className="bg-white border-top py-3 text-center text-muted small mt-auto">
            <div className="container">
              © {new Date().getFullYear()} ElectroMart. All rights reserved. Built with Spring Boot & React.
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
