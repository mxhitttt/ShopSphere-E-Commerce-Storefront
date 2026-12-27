
import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import ShopProvider from "./context/ShopContext";
import { AuthProvider } from "./context/AuthContext";

import Layout from "./components/layout/Layout";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";
import Dashboard from "./pages/Dashboard";
import ResetPassword from "./pages/ResetPassword";

import CollectionPage from "./pages/CollectionPage";
import Categories from "./pages/Categories";
import About from "./pages/About";

import TrackOrder from "./pages/TrackOrder";
import Contact from "./pages/Contact";
import Address from "./pages/Address";
import Shipping from "./pages/Shipping";

function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const sectionId = decodeURIComponent(hash.slice(1));

      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);

  return null;
}

function App() {
  return (
    <AuthProvider>
      <ShopProvider>
        <BrowserRouter>
          <ScrollToTop />

          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              <Route path="/new-arrivals" element={<CollectionPage />} />
              <Route path="/best-sellers" element={<CollectionPage />} />
              <Route path="/deals" element={<CollectionPage />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/about" element={<About />} />

              <Route path="/track-order" element={<TrackOrder />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/address" element={<Address />} />
              <Route path="/shipping" element={<Shipping />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ShopProvider>
    </AuthProvider>
  );
}

export default App;
