import { Link, useLocation } from "react-router-dom";

const pages = {
  contact: "Contact us",
  help: "Help center",
  shipping: "Shipping info",
  returns: "Returns & refunds",
  "track-order": "Track order",
  about: "About FreshCart",
  delivery: "Delivery",
  privacy: "Privacy policy",
  "privacy-policy": "Privacy policy",
  terms: "Terms of service",
  cookies: "Cookie policy",
  deals: "Deals",
  profile: "My account",
};

export default function InfoPage() {
  const page = useLocation().pathname.split("/").pop();
  const title = pages[page] || "Information";
  return (
    <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 text-center shadow-sm">
      <h1 className="mb-3 text-2xl font-semibold">{title}</h1>
      <p className="text-gray-500">This page's content will be available soon.</p>
      <Link to="/" className="btn mt-6">
        Back to home
      </Link>
    </div>
  );
}
