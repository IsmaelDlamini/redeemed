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
import Admin from './pages/Admin'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import NotFound from './pages/NotFound'
import Contact from './pages/Contact'
import { useLocation } from 'react-router-dom';
import ReactGA from 'react-ga4';

// Component to track pageviews on route changes. Must be rendered inside Router.
const PageViewTracker = () => {
  const location = useLocation();
  useEffect(() => {
    try {
      ReactGA.send({ hitType: 'pageview', page: location.pathname + location.search });
    } catch (e) {}
  }, [location]);
  return null;
};

function App() {
  const location = useLocation();

  useEffect(() => {
    try {
      ReactGA.send({ hitType: 'pageview', page: location.pathname + location.search });
    } catch (e) {}
  }, [location]);
  

  return (
    <>

    <Router>
      <PageViewTracker />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
         <Route path="/product/:idOrSlug" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
    <Route path="/checkout" element={<Checkout />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="*" element={<NotFound />} />
    <Route path="/privacy" element={<Privacy />} />
    <Route path="/terms" element={<Terms />} />
        <Route path="/account" element={<Account />} />
        <Route path="/products/men" element={<Products />} />
        <Route path="/products/women" element={<Products />} />
        <Route path="/order-summary" element={<OrderSummary />} />
         <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
