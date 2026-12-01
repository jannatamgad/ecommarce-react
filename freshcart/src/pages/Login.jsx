import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaFacebook,
  FaGoogle,
  FaLock,
  FaShieldAlt,
  FaShoppingCart,
  FaStar,
  FaTruck,
  FaUsers,
  FaHeadset,
  FaCreditCard,
} from "react-icons/fa";
import { signin, errorMessage } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { mergeGuestCart } from "../hooks/useShop";
import Logo from "../components/Logo";

const social = (name) => () => toast(`${name} sign-in is not available yet`);

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get("redirect");

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await signin(form);
      login(res.token);
      await mergeGuestCart(); 
      qc.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Welcome back!");
      navigate(redirect && redirect.startsWith("/") && !redirect.startsWith("//") ? redirect : "/");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-10" id="login-section">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        {/* Left: marketing panel */}
        <div className="hidden lg:block">
          <div className="text-center space-y-6">
            <div className="w-full h-96 rounded-2xl shadow-lg bg-gradient-to-br from-primary-600 via-primary-500 to-primary-300 flex items-center justify-center">
              <FaShoppingCart className="text-white/90" size={120} />
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-gray-800">FreshCart - Your One-Stop Shop for Fresh Products</h2>
              <p className="text-lg text-gray-600">
                Join thousands of happy customers who trust FreshCart for their daily grocery needs
              </p>
              <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
                <div className="flex items-center"><FaTruck className="text-primary-600 mr-2" />Free Delivery</div>
                <div className="flex items-center"><FaShieldAlt className="text-primary-600 mr-2" />Secure Payment</div>
                <div className="flex items-center"><FaHeadset className="text-primary-600 mr-2" />24/7 Support</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: form card */}
        <div className="w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-4">
                <Logo className="text-3xl" />
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Welcome Back!</h1>
              <p className="text-gray-600">Sign in to continue your fresh shopping experience</p>
            </div>

            <div className="space-y-3 mb-6">
              <button
                type="button"
                onClick={social("Google")}
                className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all duration-200"
              >
                <FaGoogle className="text-red-500" />
                <span className="font-medium text-gray-700">Continue with Google</span>
              </button>
              <button
                type="button"
                onClick={social("Facebook")}
                className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all duration-200"
              >
                <FaFacebook className="text-blue-600" />
                <span className="font-medium text-gray-700">Continue with Facebook</span>
              </button>
            </div>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500 font-medium">OR CONTINUE WITH EMAIL</span>
              </div>
            </div>

            <form onSubmit={submit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    className="input pl-12"
                    placeholder="Enter your email"
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={set("email")}
                  />
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
                    Password
                  </label>
                  <Link to="/forget-password" className="text-sm text-primary-600 hover:text-primary-700 cursor-pointer font-medium">
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    className="input pl-12 pr-12"
                    placeholder="Enter your password"
                    type={show ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={set("password")}
                  />
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    aria-label="Show password"
                  >
                    {show ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input
                    className="h-4 w-4 text-primary-600 accent-primary-600 border-2 border-gray-300 rounded focus:ring-primary-500"
                    type="checkbox"
                    name="rememberMe"
                    defaultChecked
                  />
                  <span className="ml-3 text-sm text-gray-700">Keep me signed in</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary-600 text-white py-3 px-4 rounded-xl hover:bg-primary-700 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className="text-center mt-8 pt-6 border-t border-gray-100">
              <p className="text-gray-600">
                New to FreshCart?
                <Link to="/register" className="text-primary-600 hover:text-primary-700 ms-2 font-semibold cursor-pointer">
                  Create an account
                </Link>
              </p>
            </div>

            <div className="flex items-center justify-center space-x-6 mt-6 text-xs text-gray-500">
              <div className="flex items-center"><FaLock className="text-primary-600 mr-1" />SSL Secured</div>
              <div className="flex items-center"><FaUsers className="text-primary-600 mr-1" />50K+ Users</div>
              <div className="flex items-center"><FaStar className="text-yellow-400 mr-1" />4.9 Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
