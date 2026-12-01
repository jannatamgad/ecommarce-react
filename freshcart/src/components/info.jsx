import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";


export function InfoHero({ icon: Icon, title, subtitle }) {
  return (
    <div className="bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
      <div className="container mx-auto px-4 py-12 sm:py-16">
        <nav className="flex items-center gap-2 text-sm text-white/70 mb-8">
          <Link to="/" className="hover:text-white transition-colors duration-200">Home</Link>
          <span className="text-white/40">/</span>
          <span className="text-white font-medium">{title}</span>
        </nav>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-2xl shadow-primary-900/30 ring-1 ring-white/30">
            <Icon size={32} />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">{title}</h1>
            {subtitle && <p className="text-white/80 mt-2 text-lg">{subtitle}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}


export function InfoCard({ icon: Icon, eyebrow, title, children, className = "" }) {
  return (
    <section
      className={`bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm hover:shadow-lg hover:border-primary-100 transition-all duration-300 group ${className}`}
    >
      <div className="flex items-start gap-4 mb-5">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-100 to-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0 group-hover:from-primary-500 group-hover:to-primary-400 group-hover:text-white transition-all duration-300">
          <Icon size={18} />
        </div>
        <div>
          {eyebrow && (
            <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">{eyebrow}</span>
          )}
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}


export function NumberedItems({ number, items }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const { label, text } = typeof item === "string" ? { text: item } : item;
        return (
          <div key={i} className="flex items-start gap-3 text-gray-600 leading-relaxed">
            <span className="text-xs font-bold text-primary-500 bg-primary-50 px-2 py-0.5 rounded-md mt-0.5 flex-shrink-0 w-9 text-center">
              {number}.{i + 1}
            </span>
            <p className="text-sm">
              {label && <strong className="text-gray-800">{label}: </strong>}
              {text}
            </p>
          </div>
        );
      })}
    </div>
  );
}


export function PageFooterNav({ to, label }) {
  return (
    <div className="mt-12 pt-8 border-t border-gray-200">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium transition-all duration-200"
        >
          <FaArrowLeft size={13} />
          Back to Home
        </Link>
        <Link
          to={to}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-500 text-white hover:bg-primary-600 font-medium shadow-lg shadow-primary-500/25 transition-all duration-200"
        >
          {label}
          <span className="text-lg">→</span>
        </Link>
      </div>
    </div>
  );
}


export function NeedHelp({ icon: Icon }) {
  return (
    <div className="mt-8 bg-primary-50 rounded-3xl p-6 sm:p-8 border border-primary-100">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm text-primary-600">
          <Icon size={20} />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-1">Still need help?</h3>
          <p className="text-gray-600 text-sm mb-3">
            Our support team is available 24/7. Send us a message and we'll get back to you within 24 hours.
          </p>
          <Link
            to="/contact"
            className="text-primary-600 font-medium text-sm hover:underline inline-flex items-center gap-1"
          >
            Contact Support →
          </Link>
        </div>
      </div>
    </div>
  );
}
