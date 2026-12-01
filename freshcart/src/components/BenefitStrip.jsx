import { FaHeadset, FaLock, FaTruck, FaUndo } from "react-icons/fa";

const items = [
  [FaTruck, "Free Shipping", "On orders over 500 EGP"],
  [FaUndo, "Easy Returns", "14-day return policy"],
  [FaLock, "Secure Payment", "100% secure checkout"],
  [FaHeadset, "24/7 Support", "Contact us anytime"],
];

export default function BenefitStrip() {
  return (
    <div className="bg-primary-50 border-y border-primary-100">
      <div className="container mx-auto px-4 py-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map(([Icon, title, text]) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
                <Icon className="text-primary-600" size={18} />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm">{title}</h4>
                <p className="text-gray-500 text-xs">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
