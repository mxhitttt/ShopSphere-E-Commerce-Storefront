
import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import ShopProvider from "./context/ShopContext";
import { AuthProvider } from "./context/AuthContext";

import Layout from "./components/layout/Layout";

const Home = lazy(() => import("./pages/Home"));
const Shop = lazy(() => import("./pages/Shop"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const Cart = lazy(() => import("./pages/Cart"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));

const CollectionPage = lazy(() => import("./pages/CollectionPage"));
const Categories = lazy(() => import("./pages/Categories"));
const About = lazy(() => import("./pages/About"));

const TrackOrder = lazy(() => import("./pages/TrackOrder"));
const Contact = lazy(() => import("./pages/Contact"));
const Address = lazy(() => import("./pages/Address"));
const Shipping = lazy(() => import("./pages/Shipping"));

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

          <Suspense fallback={null}>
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
          </Suspense>
        </BrowserRouter>
      </ShopProvider>
    </AuthProvider>
  );
}

export default App;
