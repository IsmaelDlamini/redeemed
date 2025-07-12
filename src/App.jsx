import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Products from './pages/Products'
import Product from './pages/product'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Account from './pages/Account'
import OrderSummary from './pages/OrderSummary'

function App() {
  

  return (
    <>

    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
         <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
        <Route path="/account" element={<Account />} />
        <Route path="/products/men" element={<Products />} />
        <Route path="/products/women" element={<Products />} />
        <Route path="/order-summary" element={<OrderSummary />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
