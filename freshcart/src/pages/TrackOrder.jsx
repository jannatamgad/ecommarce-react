import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  FaBoxOpen,
  FaClipboardCheck,
  FaCreditCard,
  FaHeadset,
  FaRoute,
  FaSearch,
  FaSignInAlt,
} from "react-icons/fa";
import { getUserOrders } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { InfoCard, InfoHero, PageFooterNav } from "../components/info";
import { Loader } from "../components/ui";

const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "";

function Timeline({ order }) {
  const cash = order.paymentMethodType === "cash";
  const steps = [
    { label: "Order Placed", sub: fmtDate(order.createdAt), done: true, Icon: FaClipboardCheck },
    {
      label: "Payment",
      sub: order.isPaid ? "Paid" : cash ? "Pay on delivery" : "Awaiting payment",
      done: !!order.isPaid,
      Icon: FaCreditCard,
    },
    {
      label: "Delivered",
      sub: order.isDelivered ? "Delivered" : "On its way",
      done: !!order.isDelivered,
      Icon: FaBoxOpen,
    },
  ];

  return (
    <ol className="flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-0">
      {steps.map((s, i) => (
        <li key={s.label} className="relative flex sm:flex-1 sm:flex-col items-center sm:text-center gap-4 sm:gap-2">
          {i > 0 && (
            <span
              className={`hidden sm:block absolute top-5 right-1/2 w-full h-0.5 ${s.done ? "bg-primary-500" : "bg-gray-200"}`}
            />
          )}
          <div
            className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
              s.done ? "bg-primary-600 text-white ring-4 ring-primary-100" : "bg-gray-100 text-gray-400"
            }`}
          >
            <s.Icon size={15} />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">{s.label}</p>
            <p className="text-xs text-gray-500">{s.sub}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function OrderResult({ order }) {
  const address = order.shippingAddress;
  return (
    <div className="mt-6 rounded-2xl border border-gray-100 bg-gray-50/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <h3 className="font-bold text-gray-900">Order #{order.id}</h3>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            order.isDelivered ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {order.isDelivered ? "Delivered" : "In progress"}
        </span>
      </div>

      <Timeline order={order} />

      <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
        <div className="flex gap-3 overflow-x-auto pb-1">
          {(order.cartItems || []).map((item) => (
            <Link key={item._id} to={`/products/${item.product?.id}`} className="w-24 shrink-0 text-center">
              <img
                src={item.product?.imageCover}
                alt={item.product?.title}
                className="h-20 w-full rounded-lg bg-white object-contain p-1 border border-gray-100"
              />
              <p className="mt-1 line-clamp-1 text-xs text-gray-700">{item.product?.title}</p>
              <p className="text-xs text-gray-500">
                {item.count} × {item.price}
              </p>
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4 text-sm">
          {address && (
            <div className="text-gray-600">
              <p className="font-medium text-gray-800">Delivering to</p>
              <p>{address.details}</p>
              <p>
                {address.city} · {address.phone}
              </p>
            </div>
          )}
          <p className="font-semibold text-gray-900 ml-auto">Total: {order.totalOrderPrice} EGP</p>
        </div>
      </div>
    </div>
  );
}

export default function TrackOrder() {
  const { token, user } = useAuth();
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["orders", user?.id],
    queryFn: () => getUserOrders(user.id),
    enabled: !!token && !!user?.id,
  });

  const orders = Array.isArray(data) ? data : data?.data || [];
  const found = query ? orders.find((o) => String(o.id) === query || o._id === query) : null;
  const recent = [...orders].reverse().slice(0, 3);

  const submit = (e) => {
    e.preventDefault();
    setQuery(input.trim().replace(/^#/, ""));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <InfoHero icon={FaRoute} title="Track Order" subtitle="Check where your order is right now" />

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <InfoCard icon={FaSearch} title="Find Your Order" className="lg:col-span-2">
            {!token ? (
              <div className="rounded-2xl bg-primary-50 border border-primary-100 p-6 text-center">
                <p className="text-gray-700">Sign in to see the orders on your account and track their status.</p>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/login?redirect=/track-order"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700 transition-colors"
                  >
                    <FaSignInAlt size={14} />
                    Sign In
                  </Link>
                  <Link
                    to="/register?redirect=/track-order"
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-primary-600 px-6 py-3 font-semibold text-primary-600 hover:bg-primary-50 transition-colors"
                  >
                    Create Account
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <label htmlFor="order-id" className="block text-sm font-semibold text-gray-700 mb-2">
                      Order Number
                    </label>
                    <input
                      id="order-id"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="e.g. 123456"
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="sm:self-end inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-8 py-3.5 font-semibold text-white hover:bg-primary-700 transition-colors"
                  >
                    <FaSearch size={13} />
                    Track
                  </button>
                </form>

                {recent.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-gray-500">
                    <span>Recent:</span>
                    {recent.map((o) => (
                      <button
                        key={o._id}
                        type="button"
                        onClick={() => {
                          setInput(String(o.id));
                          setQuery(String(o.id));
                        }}
                        className="rounded-lg bg-gray-100 px-3 py-1 font-medium text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors"
                      >
                        #{o.id}
                      </button>
                    ))}
                  </div>
                )}

                {isLoading && <Loader label="Loading your orders..." />}
                {isError && (
                  <p className="mt-6 text-sm text-red-600">
                    We couldn't load your orders.{" "}
                    <button onClick={() => refetch()} className="font-semibold underline">
                      Try again
                    </button>
                  </p>
                )}
                {query && !isLoading && !isError && found && <OrderResult order={found} />}
                {query && !isLoading && !isError && !found && (
                  <p className="mt-6 rounded-xl bg-yellow-50 border border-yellow-200 p-4 text-sm text-yellow-800">
                    We couldn't find order <strong>#{query}</strong> on your account. Check the number in your{" "}
                    <Link to="/allorders" className="font-semibold underline">
                      order history
                    </Link>
                    .
                  </p>
                )}
              </>
            )}
          </InfoCard>

          <div className="space-y-6">
            <InfoCard icon={FaClipboardCheck} title="Where's my order number?">
              <p className="text-sm text-gray-600 leading-relaxed">
                Your order number is shown at the top of each order in your{" "}
                <Link to="/allorders" className="text-primary-600 font-semibold hover:underline">
                  order history
                </Link>{" "}
                and in your order confirmation.
              </p>
            </InfoCard>

            <div className="bg-primary-50 rounded-3xl p-6 border border-primary-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm text-primary-600">
                  <FaHeadset size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Need a hand?</h3>
                  <p className="text-gray-600 text-sm mb-3">Can't find your order or something looks wrong?</p>
                  <Link to="/contact" className="text-primary-600 font-medium text-sm hover:underline">
                    Contact Support →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <PageFooterNav to="/shipping" label="Shipping Info" />
      </div>
    </div>
  );
}
