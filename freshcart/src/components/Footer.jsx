import { Link } from "react-router-dom";
import {
  FaCcMastercard,
  FaCcPaypal,
  FaCcVisa,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import Logo from "./Logo";

const link = "text-gray-400 hover:text-primary-400 transition-colors text-sm";

const columns = [
  [
    "Shop",
    [
      ["All Products", "/products"],
      ["Categories", "/categories"],
      ["Brands", "/brands"],
      ["Electronics", "/products?category=6439d58a0049ad0b52b9003f"],
      ["Men's Fashion", "/products?category=6439d2d167d9aa4ca970649f"],
      ["Women's Fashion", "/products?category=6439d5b90049ad0b52b90048"],
    ],
  ],
  [
    "Account",
    [
      ["My Account", "/profile"],
      ["Order History", "/profile/orders"],
      ["Wishlist", "/wishlist"],
      ["Shopping Cart", "/cart"],
      ["Sign In", "/login"],
      ["Create Account", "/register"],
    ],
  ],
  [
    "Support",
    [
      ["Contact Us", "/contact"],
      ["Help Center", "/help"],
      ["Shipping Info", "/shipping"],
      ["Returns & Refunds", "/returns"],
      ["Track Order", "/track-order"],
    ],
  ],
  [
    "Legal",
    [
      ["Privacy Policy", "/privacy"],
      ["Terms of Service", "/terms"],
      ["Cookie Policy", "/cookies"],
    ],
  ],
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="mb-6 inline-block">
              <div className="bg-white rounded-lg px-4 py-2 inline-block">
                <Logo className="text-2xl" />
              </div>
            </div>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you
              the best brands at competitive prices with a seamless shopping experience.
            </p>
            <div className="space-y-3 mb-6">
              <a href="tel:+18001234567" className="flex items-center gap-3 text-gray-400 hover:text-primary-400 transition-colors text-sm">
                <FaPhoneAlt className="text-primary-500" size={13} />
                <span>+1 (800) 123-4567</span>
              </a>
              <a href="mailto:support@freshcart.com" className="flex items-center gap-3 text-gray-400 hover:text-primary-400 transition-colors text-sm">
                <FaEnvelope className="text-primary-500" size={13} />
                <span>support@freshcart.com</span>
              </a>
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <FaMapMarkerAlt className="text-primary-500 mt-1" size={13} />
                <span>123 Commerce Street, New York, NY 10001</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-600 hover:text-white transition-colors"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {columns.map(([title, links]) => (
            <div key={title} className="lg:col-span-2">
              <h3 className="font-semibold text-lg mb-5">{title}</h3>
              <ul className="space-y-3">
                {links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className={link}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {new Date().getFullYear()} FreshCart. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              {[
                [FaCcVisa, "Visa"],
                [FaCcMastercard, "Mastercard"],
                [FaCcPaypal, "PayPal"],
              ].map(([Icon, label]) => (
                <div key={label} className="flex items-center gap-2 text-gray-500 text-sm">
                  <Icon size={18} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
