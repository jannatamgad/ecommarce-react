import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Brands from "./pages/Brands";
import BrandDetails from "./pages/BrandDetails";
import Categories from "./pages/Categories";
import CategoryDetails from "./pages/CategoryDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ChangePassword from "./pages/ChangePassword";
import InfoPage from "./pages/InfoPage";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Shipping from "./pages/Shipping";
import Returns from "./pages/Returns";
import TrackOrder from "./pages/TrackOrder";
import NotFound from "./pages/NotFound";

function GuestRoute({ children }) {
  const { token } = useAuth();
  return token ? <Navigate to="/" replace /> : children;
}

const guard = (el) => <ProtectedRoute>{el}</ProtectedRoute>;

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:id" element={<ProductDetails />} />
        <Route path="brands" element={<Brands />} />
        <Route path="brands/:id" element={<BrandDetails />} />
        <Route path="categories" element={<Categories />} />
        <Route path="categories/:id" element={<CategoryDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="wishlist" element={guard(<Wishlist />)} />
        <Route path="checkout" element={guard(<Checkout />)} />
        <Route path="allorders" element={guard(<Orders />)} />
        <Route path="profile/orders" element={guard(<Orders />)} />
        <Route path="change-password" element={guard(<ChangePassword />)} />

        <Route path="contact" element={<Contact />} />
        <Route path="terms" element={<Terms />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="privacy-policy" element={<Privacy />} />
        <Route path="shipping" element={<Shipping />} />
        <Route path="returns" element={<Returns />} />
        <Route path="track-order" element={<TrackOrder />} />
        {["help", "cookies", "about", "delivery", "deals", "profile"].map((p) => (
          <Route key={p} path={p} element={<InfoPage />} />
        ))}

        <Route path="login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="signup" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
        <Route path="forget-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
      </Route>

      {/* 404 draws its own full-width page */}
      <Route element={<Layout fullWidth />}>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
