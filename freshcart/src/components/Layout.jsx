import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BenefitStrip from "./BenefitStrip";


const FULL_WIDTH_PAGES = [
  "/",
  "/products",
  "/brands",
  "/register",
  "/signup",
  "/cart",
  "/wishlist",
  "/contact",
  "/terms",
  "/privacy",
  "/privacy-policy",
  "/shipping",
  "/returns",
  "/track-order",
];

export default function Layout({ fullWidth: forceFull = false }) {
  const { pathname } = useLocation();
  const fullWidth = forceFull || FULL_WIDTH_PAGES.includes(pathname);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className={fullWidth ? "flex-1" : "container mx-auto flex-1 px-4 py-6"}>
        <Outlet />
      </main>
      <BenefitStrip />
      <Footer />
    </div>
  );
}
