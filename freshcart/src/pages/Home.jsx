import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import {
  FaApple,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaEnvelope,
  FaGooglePlay,
  FaHeadset,
  FaLeaf,
  FaPaperPlane,
  FaShieldAlt,
  FaStar,
  FaTag,
  FaTruck,
  FaUndo,
} from "react-icons/fa";
import { getCategories, getProducts } from "../api/api";
import ProductCard from "../components/ProductCard";
import { ErrorBox, Loader } from "../components/ui";


const SLIDE_IMAGE = "/images/home-slider-1.png";

const slides = [
  { title: "Fresh Products Delivered to your Door", text: "Get 20% off your first order", primary: ["Shop Now", "/products", "text-green-500"], secondary: ["View Deals", "/deals"] },
  { title: "Premium Quality Guaranteed", text: "Fresh from farm to your table", primary: ["Shop Now", "/products", "text-blue-500"], secondary: ["Learn More", "/about"] },
  { title: "Fast & Free Delivery", text: "Same day delivery available", primary: ["Order Now", "/products", "text-purple-500"], secondary: ["Delivery Info", "/delivery"] },
];

const features = [
  [FaTruck, "Free Shipping", "On orders over 500 EGP", "bg-blue-50 text-blue-500"],
  [FaShieldAlt, "Secure Payment", "100% secure transactions", "bg-emerald-50 text-emerald-500"],
  [FaUndo, "Easy Returns", "14-day return policy", "bg-orange-50 text-orange-500"],
  [FaHeadset, "24/7 Support", "Dedicated support team", "bg-purple-50 text-purple-500"],
];

const perks = [
  [FaLeaf, "Fresh Picks Weekly"],
  [FaTag, "Free Delivery Codes"],
  [FaStar, "Members-Only Deals"],
];

function SectionTitle({ children, accent }) {
  return (
    <div className="flex items-center gap-3 my-8">
      <div className="h-8 w-1.5 bg-linear-to-b from-emerald-500 to-emerald-700 rounded-full"></div>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
        {children} <span className="text-emerald-600">{accent}</span>
      </h2>
    </div>
  );
}

export default function Home() {
  const [email, setEmail] = useState("");
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const categories = useQuery({ queryKey: ["categories"], queryFn: getCategories });
  const products = useQuery({ queryKey: ["products", "home"], queryFn: () => getProducts({ limit: 40 }) });

  const subscribe = (e) => {
    e.preventDefault();
    toast.success("Thanks for subscribing!");
    setEmail("");
  };

  return (
    <div className="overflow-x-clip">
      {/* Hero slider */}
      <div className="relative">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          loop
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
        >
          {slides.map((s) => (
            <SwiperSlide key={s.title}>
              <div
                className="h-[400px] flex items-center justify-center bg-green-600"
                style={{ backgroundImage: `url(${SLIDE_IMAGE})`, backgroundSize: "cover", backgroundPosition: "center" }}
              >
                <div className="overlay py-20 text-white p-4 w-full h-full bg-linear-to-r from-green-500/90 to-green-400/50">
                  <div className="container h-full content-center">
                    <h2 className="text-white text-3xl font-bold mb-4 max-w-96">{s.title}</h2>
                    <p>{s.text}</p>
                    <div className="mt-4">
                      <Link
                        to={s.primary[1]}
                        className={`bg-white border-2 border-white/50 ${s.primary[2]} inline-block px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform`}
                      >
                        {s.primary[0]}
                      </Link>
                      <Link
                        to={s.secondary[1]}
                        className="bg-transparent border-2 border-white/50 text-white ml-2 inline-block px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform"
                      >
                        {s.secondary[0]}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div
          ref={prevRef}
          className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white/90 hover:bg-white text-green-500 hover:text-green-600 rounded-full w-12 h-12 hidden md:flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
        >
          <FaChevronLeft />
        </div>
        <div
          ref={nextRef}
          className="custom-next absolute right-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white/90 hover:bg-white text-green-500 hover:text-green-600 rounded-full w-12 h-12 hidden md:flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
        >
          <FaChevronRight />
        </div>
      </div>

      {/* Feature cards */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map(([Icon, title, text, color]) => (
              <div key={title} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className={`${color} w-12 h-12 rounded-full flex items-center justify-center shrink-0`}>
                  <Icon />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
                  <p className="text-xs text-gray-500">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by category */}
      <section id="categories" className="py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8">
            <SectionTitle accent="Category">Shop By</SectionTitle>
            <Link to="/categories" className="text-primary-600 self-end sm:self-auto hover:text-primary-700 font-medium flex items-center cursor-pointer gap-2">
              View All Categories <FaArrowRight size={12} />
            </Link>
          </div>
          {categories.isLoading ? (
            <Loader />
          ) : categories.isError ? (
            <ErrorBox onRetry={categories.refetch} />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.data.data.map((c) => (
                <Link
                  key={c._id}
                  to={`/products?category=${c._id}`}
                  className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition group cursor-pointer"
                >
                  <div className="h-20 w-20 overflow-hidden bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-primary-200 transition">
                    <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-medium">{c.name}</h3>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Deals */}
      <section className="py-10">
        <div className="container mx-auto px-4 xl:px-0">
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { badge: "🔥", tag: "Deal of the Day", title: "Fresh Organic Fruits", text: "Get up to 40% off on selected organic fruits", off: "40% OFF", code: "ORGANIC40", cta: "Shop Now", to: "/products", bg: "from-emerald-500 to-emerald-700", btn: "text-emerald-600" },
              { badge: "✨", tag: "New Arrivals", title: "Exotic Vegetables", text: "Discover our latest collection of premium vegetables", off: "25% OFF", code: "FRESH25", cta: "Explore Now", to: "/products?sort=newest", bg: "from-orange-400 to-rose-500", btn: "text-orange-500" },
            ].map((d) => (
              <div key={d.title} className={`relative overflow-hidden rounded-2xl bg-linear-to-br ${d.bg} p-8 text-white`}>
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm mb-4">
                    <span>{d.badge}</span>
                    <span>{d.tag}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">{d.title}</h3>
                  <p className="text-white/80 mb-4">{d.text}</p>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-3xl font-bold">{d.off}</div>
                    <div className="text-sm text-white/70">
                      Use code: <span className="font-bold text-white">{d.code}</span>
                    </div>
                  </div>
                  <Link to={d.to} className={`inline-flex items-center gap-2 bg-white ${d.btn} px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors`}>
                    {d.cta} <FaArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="py-10">
        <div className="container mx-auto px-4 xl:px-0">
          <SectionTitle accent="Products">Featured</SectionTitle>
          {products.isLoading ? (
            <Loader />
          ) : products.isError ? (
            <ErrorBox onRetry={products.refetch} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {products.data.data.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter + app */}
      <section className="py-16 bg-linear-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 xl:px-0">
          <div className="relative">
            <div className="bg-linear-to-br from-emerald-50 via-white to-teal-50 rounded-[2.5rem] border border-emerald-100/50 shadow-2xl shadow-emerald-500/10 overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-linear-to-br from-emerald-200/40 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-linear-to-tr from-teal-200/30 to-transparent rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>

              <div className="relative grid lg:grid-cols-5 gap-8 p-8 lg:p-14">
                <div className="lg:col-span-3 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-linear-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30 text-white">
                      <FaEnvelope size={22} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">Newsletter</h3>
                      <p className="text-xs text-gray-500">50,000+ subscribers</p>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-snug">
                      Get the Freshest Updates <span className="text-emerald-600">Delivered Free</span>
                    </h2>
                    <p className="text-gray-500 mt-3 text-lg">Weekly recipes, seasonal offers &amp; exclusive member perks.</p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {perks.map(([Icon, label]) => (
                      <div key={label} className="flex items-center gap-2.5 bg-white/80 backdrop-blur-sm border border-emerald-100 px-4 py-2.5 rounded-full shadow-sm">
                        <div className="w-7 h-7 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                          <Icon size={12} />
                        </div>
                        <span className="text-sm font-medium text-gray-700">{label}</span>
                      </div>
                    ))}
                  </div>

                  <form className="pt-2" onSubmit={subscribe}>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="relative flex-1">
                        <input
                          placeholder="you@example.com"
                          className="w-full pl-5 pr-5 py-4 bg-white border-2 border-gray-200 rounded-2xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all text-base shadow-sm"
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <button
                        type="submit"
                        className="group flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-300 shadow-lg bg-linear-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-500/30 hover:shadow-emerald-500/40 hover:scale-[1.02]"
                      >
                        <span>Subscribe</span>
                        <FaPaperPlane size={14} />
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 mt-3 pl-1">✨ Unsubscribe anytime. No spam, ever.</p>
                  </form>
                </div>

                <div className="lg:col-span-2 lg:border-l lg:border-emerald-100 lg:pl-8">
                  <div className="h-full flex flex-col justify-center">
                    <div className="bg-linear-to-br from-gray-900 to-gray-800 rounded-3xl p-8 text-white relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl"></div>
                      <div className="absolute bottom-0 left-0 w-24 h-24 bg-teal-500/20 rounded-full blur-2xl"></div>
                      <div className="relative space-y-5">
                        <div className="inline-block bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-3 py-1.5 rounded-full border border-emerald-500/30">
                          📱 MOBILE APP
                        </div>
                        <h3 className="text-2xl font-bold leading-tight">Shop Faster on Our App</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">Get app-exclusive deals &amp; 15% off your first order.</p>
                        <div className="flex flex-col gap-3 pt-2">
                          {[
                            [FaApple, "Download on", "App Store"],
                            [FaGooglePlay, "Get it on", "Google Play"],
                          ].map(([Icon, small, big]) => (
                            <a
                              key={big}
                              href="#"
                              onClick={(e) => e.preventDefault()}
                              className="flex items-center gap-3 bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/10 px-4 py-3 rounded-xl transition-all hover:scale-[1.02]"
                            >
                              <Icon size={24} />
                              <div className="text-left">
                                <div className="text-[10px] text-gray-400 uppercase tracking-wide">{small}</div>
                                <div className="text-sm font-semibold -mt-0.5">{big}</div>
                              </div>
                            </a>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 pt-2 text-sm">
                          <span className="text-yellow-400">★★★★★</span>
                          <span className="text-gray-400">4.9 • 100K+ downloads</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
