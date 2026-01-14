import React from 'react'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ProductDetail from './pages/ProductDetail'
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { useLocation } from "react-router-dom";
import AllProducts from './pages/AllProducts'
import Cart from './pages/Cart'
import { Toaster } from "react-hot-toast";

function App() {
    const location = useLocation();
  const hideNavbar = location.pathname === "/login";

  return (
  <>
        {!hideNavbar && <Navbar />}

     {/* <Navbar /> */}
      <Toaster position="top-right" />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/product/:id" element={<ProductDetail />} />
       <Route path="/products" element={<AllProducts />} />

      <Route path="/profile" element={<Profile />} />
      <Route path="/cart" element={<Cart />} />

    </Routes>
     {!hideNavbar && <Footer />}
  </>
  )
}

export default App