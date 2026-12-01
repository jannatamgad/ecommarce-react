import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaChevronDown,
  FaEnvelope,
  FaGift,
  FaHeadset,
  FaHeart,
  FaPhoneAlt,
  FaSearch,
  FaShoppingCart,
  FaSignInAlt,
  FaTimes,
  FaTruck,
  FaUser,
  FaUserPlus,
} from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useCart, useWishlist } from "../hooks/useShop";
import Logo from "./Logo";

const FEATURED_CATEGORIES = ["Electronics", "Women's Fashion", "Men's Fashion", "Beauty & Health"];

const topLink =
  "flex items-center gap-1.5 text-gray-600 hover:text-primary-600 transition-colors";
const navLink = "text-gray-700 hover:text-primary-600 font-medium transition-colors";
const drawerLink =
  "flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-colors";

export default function Navbar() {
  const { token, user, logout } = useAuth();
  const { data: cart } = useCart();
  const { data: wishlist } = useWishlist();
  const { data: cats } = useQuery({ queryKey: ["categories"], queryFn: getCategories });
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const menuCategories = FEATURED_CATEGORIES.map((name) =>
    (cats?.data || []).find((c) => c.name === name),
  ).filter(Boolean);

  const cartCount = cart?.numOfCartItems || 0;
  const wishCount = token ? wishlist?.count || 0 : 0;

  const submitSearch = (e) => {
    e.preventDefault();
    const q = search.trim();
    setOpen(false);
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : "/products");
  };

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/login");
  };

  return (
    <>
      {/* Top bar */}
      <div className="hidden lg:block text-sm border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-10">
            <div className="flex items-center gap-6 text-gray-500">
              <span className="flex items-center gap-2">
                <FaTruck className="text-primary-600" />
                <span>Free Shipping on Orders 500 EGP</span>
              </span>
              <span className="flex items-center gap-2">
                <FaGift className="text-primary-600" />
                <span>New Arrivals Daily</span>
              </span>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-gray-500">
                <a href="tel:+18001234567" className="flex items-center gap-1.5 hover:text-primary-600 transition-colors">
                  <FaPhoneAlt size={11} />
                  <span>+1 (800) 123-4567</span>
                </a>
                <a href="mailto:support@freshcart.com" className="flex items-center gap-1.5 hover:text-primary-600 transition-colors">
                  <FaEnvelope size={12} />
                  <span>support@freshcart.com</span>
                </a>
              </div>
              <span className="w-px h-4 bg-gray-200"></span>
              <div className="flex items-center gap-4">
                {token ? (
                  <>
                    <span className="flex items-center gap-1.5 text-gray-600">
                      <FaUser size={12} />
                      {user?.name?.split(" ")[0]}
                    </span>
                    <Link to="/allorders" className={topLink}>Orders</Link>
                    <Link to="/change-password" className={topLink}>Change password</Link>
                    <button onClick={handleLogout} className={topLink}>Logout</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className={topLink}>
                      <FaUser size={12} />
                      <span>Sign In</span>
                    </Link>
                    <Link to="/register" className={topLink}>
                      <FaUserPlus size={13} />
                      <span>Sign Up</span>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="bg-white">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16 lg:h-[72px] gap-4 lg:gap-8">
              <Logo className="text-xl lg:text-2xl" />

              <form onSubmit={submitSearch} className="hidden lg:flex flex-1 max-w-2xl">
                <div className="relative w-full">
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search for products, brands and more..."
                    className="w-full px-5 py-3 pr-12 rounded-full border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all text-sm"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-primary-600 text-white flex items-center justify-center hover:bg-primary-700 transition-colors"
                    aria-label="Search"
                  >
                    <FaSearch size={13} />
                  </button>
                </div>
              </form>

              <nav className="hidden xl:flex items-center gap-6">
                <NavLink to="/" end className={navLink}>Home</NavLink>
                <NavLink to="/products" className={navLink}>Shop</NavLink>
                <div className="relative group">
                  <button className="flex items-center gap-1.5 text-gray-700 hover:text-primary-600 font-medium transition-colors py-2">
                    Categories
                    <FaChevronDown size={10} />
                  </button>
                  <div className="absolute top-full left-0 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="bg-white border border-gray-100 rounded-xl shadow-xl py-2 min-w-[200px]">
                      <Link to="/categories" className="block px-4 py-2.5 text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors">
                        All Categories
                      </Link>
                      {menuCategories.map((c) => (
                        <Link
                          key={c._id}
                          to={`/products?category=${c._id}`}
                          className="block px-4 py-2.5 text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
                <NavLink to="/brands" className={navLink}>Brands</NavLink>
              </nav>

              <div className="flex items-center gap-1 lg:gap-2">
                <Link to="/contact" className="hidden lg:flex items-center gap-2 pr-3 mr-2 border-r border-gray-200 hover:opacity-80 transition-opacity">
                  <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
                    <FaHeadset className="text-primary-600" />
                  </div>
                  <div className="text-xs">
                    <div className="text-gray-400">Support</div>
                    <div className="font-semibold text-gray-700">24/7 Help</div>
                  </div>
                </Link>

                <Link to="/wishlist" title="Wishlist" className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group">
                  <FaHeart className="text-gray-600 group-hover:text-primary-600" size={18} />
                  {wishCount > 0 && (
                    <span className="absolute top-0.5 right-0.5 size-[18px] rounded-full bg-primary-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                      {wishCount}
                    </span>
                  )}
                </Link>
                <Link to="/cart" title="Cart" className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group">
                  <FaShoppingCart className="text-gray-600 group-hover:text-primary-600" size={18} />
                  {cartCount > 0 && (
                    <span className="absolute top-0.5 right-0.5 size-[18px] rounded-full bg-primary-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                      {cartCount}
                    </span>
                  )}
                </Link>

                {!token && (
                  <Link
                    to="/login"
                    className="hidden lg:flex items-center gap-2 ml-2 px-5 py-2.5 rounded-full bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold transition-colors shadow-sm shadow-primary-600/20"
                  >
                    <FaSignInAlt size={13} />
                    Sign In
                  </Link>
                )}

                <button
                  onClick={() => setOpen(true)}
                  className="lg:hidden ml-1 w-10 h-10 rounded-full bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center transition-colors"
                  aria-label="Open menu"
                >
                  <FaBars />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/50 z-50 lg:hidden transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl transition-transform duration-300 overflow-y-auto ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
            <Logo className="text-2xl" />
            <button
              onClick={() => setOpen(false)}
              className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              aria-label="Close menu"
            >
              <FaTimes />
            </button>
          </div>

          <form onSubmit={submitSearch} className="p-4 border-b border-gray-100">
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-primary-600 text-white flex items-center justify-center" aria-label="Search">
                <FaSearch size={12} />
              </button>
            </div>
          </form>

          <nav className="p-4" onClick={() => setOpen(false)}>
            <div className="space-y-1">
              <Link to="/" className={drawerLink}>Home</Link>
              <Link to="/products" className={drawerLink}>Shop</Link>
              <Link to="/categories" className={drawerLink}>Categories</Link>
              <Link to="/brands" className={drawerLink}>Brands</Link>
            </div>
          </nav>

          <div className="mx-4 border-t border-gray-100"></div>

          <div className="p-4 space-y-1" onClick={() => setOpen(false)}>
            <Link to="/wishlist" className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-primary-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center">
                  <FaHeart className="text-red-500" />
                </div>
                <span className="font-medium text-gray-700">Wishlist</span>
              </div>
              {wishCount > 0 && (
                <span className="bg-primary-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">{wishCount}</span>
              )}
            </Link>
            <Link to="/cart" className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-primary-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary-50 flex items-center justify-center">
                  <FaShoppingCart className="text-primary-600" />
                </div>
                <span className="font-medium text-gray-700">Cart</span>
              </div>
              {cartCount > 0 && (
                <span className="bg-primary-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">{cartCount}</span>
              )}
            </Link>
          </div>

          <div className="mx-4 border-t border-gray-100"></div>

          <div className="p-4 space-y-1" onClick={() => setOpen(false)}>
            {token ? (
              <div className="space-y-1 pt-2">
                <Link to="/allorders" className={drawerLink}>My orders</Link>
                <Link to="/change-password" className={drawerLink}>Change password</Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-primary-600 text-primary-600 font-semibold hover:bg-primary-50 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Link to="/login" className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors">
                  Sign In
                </Link>
                <Link to="/register" className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-primary-600 text-primary-600 font-semibold hover:bg-primary-50 transition-colors">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mx-4 mt-2 p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3 hover:bg-primary-50 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
              <FaHeadset className="text-primary-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-700">Need Help?</div>
              <div className="text-sm text-primary-600">Contact Support</div>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
}
