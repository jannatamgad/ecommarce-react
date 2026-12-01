import { Link } from "react-router-dom";
import {
  FaBoxOpen,
  FaGift,
  FaHeadset,
  FaMapMarkedAlt,
  FaRegClock,
  FaRoute,
  FaShippingFast,
  FaTags,
  FaTruck,
} from "react-icons/fa";
import { InfoCard, InfoHero, NeedHelp, NumberedItems, PageFooterNav } from "../components/info";

const highlights = [
  [FaGift, "Free Shipping", "On orders over 500 EGP"],
  [FaShippingFast, "Same-Day Delivery", "Available in most areas"],
  [FaRoute, "Track Every Order", "See your order status any time"],
];

export default function Shipping() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <InfoHero icon={FaTruck} title="Shipping Info" subtitle="Everything you need to know about getting your order" />

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {highlights.map(([Icon, title, text]) => (
            <div key={title} className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center shrink-0">
                <Icon size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
                <p className="text-gray-500 text-xs">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <InfoCard icon={FaTruck} eyebrow="Section 1" title="Delivery Options">
            <NumberedItems
              number={1}
              items={[
                { label: "Standard Delivery", text: "Typically 3-5 business days." },
                { label: "Express Delivery", text: "Typically 1-2 business days." },
                { label: "Same-Day Delivery", text: "Available in most areas for orders placed before the daily cut-off." },
              ]}
            />
          </InfoCard>

          <InfoCard icon={FaTags} eyebrow="Section 2" title="Shipping Costs">
            <NumberedItems
              number={2}
              items={[
                "Shipping is free on orders over 500 EGP.",
                "For smaller orders, the shipping fee is calculated at checkout.",
                "Any fee is shown to you before you place your order.",
              ]}
            />
          </InfoCard>

          <InfoCard icon={FaBoxOpen} eyebrow="Section 3" title="Order Processing">
            <NumberedItems
              number={3}
              items={[
                "You'll see a confirmation as soon as your order is placed.",
                "Most orders are prepared and handed to the carrier within 24 hours.",
                "Orders placed on weekends and holidays are processed the next business day.",
              ]}
            />
          </InfoCard>

          <InfoCard icon={FaMapMarkedAlt} eyebrow="Section 4" title="Delivery Areas">
            <NumberedItems
              number={4}
              items={[
                "We deliver to most areas. Enter your address at checkout to see what's available.",
                "Remote areas may take longer.",
                "Please double-check your phone number so the courier can reach you.",
              ]}
            />
          </InfoCard>

          <InfoCard icon={FaRoute} eyebrow="Section 5" title="Tracking Your Order">
            <p className="text-sm text-gray-600 leading-relaxed">
              Follow your order any time from the{" "}
              <Link to="/track-order" className="text-primary-600 hover:text-primary-700 font-semibold hover:underline">
                Track Order
              </Link>{" "}
              page, or open your order history to see every order you've placed.
            </p>
          </InfoCard>

          <InfoCard icon={FaRegClock} eyebrow="Section 6" title="Delays">
            <NumberedItems
              number={6}
              items={[
                "Shipping times are estimates only and are not guaranteed.",
                "We are not responsible for delays caused by carriers, customs, or other factors beyond our control.",
                "If your order is late, contact support and we'll help.",
              ]}
            />
          </InfoCard>
        </div>

        <NeedHelp icon={FaHeadset} />
        <PageFooterNav to="/returns" label="Returns & Refunds" />
      </div>
    </div>
  );
}
