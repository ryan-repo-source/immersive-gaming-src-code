import React, { useEffect, useState } from "react";
import { useLocation, Routes, Route } from "react-router-dom";
import Rig from "./pages/Rig";
import Merch from "./pages/Merch";
import About from "./pages/About";
import Support from "./pages/Support";
import Home from "./pages/Home";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Accessories from "./pages/Accessories";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import ScrollToTop from "./Components/ScrollTop";
import Thankyou from "./pages/Thankyou";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import Order_detail from "./pages/Order_detail";
import Reset_password from "./pages/Reset_password";
import { useProductContext } from "./context/productcontext";

function App() {

  const { footerInfo, infoFooter } = useProductContext();

  useEffect(() => {
    footerInfo();
  }, []);

  useEffect(() => {
    const linkElement = document.querySelector('link[rel="icon"]');
    if (linkElement) {
      linkElement.href = `${infoFooter?.favicon}`;
    }
  }, [infoFooter])

  return (
    <div className="App">
      <Header />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rig" element={<Rig />} />
        <Route path="/merch" element={<Merch />} />
        <Route path="/about" element={<About />} />
        <Route path="/support" element={<Support />} />
        <Route path="/accessories" element={<Accessories />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/product-detail/:id" element={<ProductDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/thankyou" element={<Thankyou />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/order-detail/:id" element={<Order_detail />} />
        <Route path="/reset-password" element={<Reset_password />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
