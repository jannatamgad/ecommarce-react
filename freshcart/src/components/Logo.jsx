import { Link } from "react-router-dom";

export default function Logo({ className = "text-2xl", dark = false }) {
  return (
    <Link to="/" className={`shrink-0 font-bold ${className}`}>
      <span className="text-primary-600">Fresh</span>
      <span className={dark ? "text-gray-800" : "text-gray-800"}>Cart</span>
    </Link>
  );
}
