import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaClock,
  FaEnvelope,
  FaFacebookF,
  FaHeadset,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhoneAlt,
  FaQuestionCircle,
  FaTwitter,
} from "react-icons/fa";

const fieldClass =
  "w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all";

const SUBJECTS = [
  ["general", "General Inquiry"],
  ["order", "Order Support"],
  ["shipping", "Shipping Question"],
  ["returns", "Returns & Refunds"],
  ["product", "Product Information"],
  ["feedback", "Feedback & Suggestions"],
  ["other", "Other"],
];

const empty = { name: "", email: "", subject: "", message: "" };

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
          <Icon className="text-primary-600" size={18} />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  
  const submit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      toast.success("Thanks! Your message has been sent. We'll get back to you soon.");
      setForm(empty);
      setSending(false);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Hero */}
      <div className="bg-linear-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
        <div className="container mx-auto px-4 py-10 sm:py-14">
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6 flex-wrap">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-white/40">/</span>
            <span className="text-white font-medium">Contact Us</span>
          </nav>
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
              <FaHeadset size={26} />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Contact Us</h1>
              <p className="text-white/80 mt-1">We'd love to hear from you. Get in touch with our team.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info column */}
          <div className="lg:col-span-1 space-y-6">
            <InfoCard icon={FaPhoneAlt} title="Phone">
              <p className="text-gray-500 text-sm mb-2">Mon-Fri from 8am to 6pm</p>
              <a href="tel:+18001234567" className="text-primary-600 font-medium hover:underline">
                +1 (800) 123-4567
              </a>
            </InfoCard>
            <InfoCard icon={FaEnvelope} title="Email">
              <p className="text-gray-500 text-sm mb-2">We'll respond within 24 hours</p>
              <a href="mailto:support@freshcart.com" className="text-primary-600 font-medium hover:underline">
                support@freshcart.com
              </a>
            </InfoCard>
            <InfoCard icon={FaMapMarkerAlt} title="Office">
              <p className="text-gray-500 text-sm">
                123 Commerce Street<br />New York, NY 10001<br />United States
              </p>
            </InfoCard>
            <InfoCard icon={FaClock} title="Business Hours">
              <p className="text-gray-500 text-sm">
                Monday - Friday: 8am - 6pm<br />Saturday: 9am - 4pm<br />Sunday: Closed
              </p>
            </InfoCard>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Follow Us</h3>
              <div className="flex items-center gap-3">
                {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-primary-600 hover:text-white transition-colors"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center">
                  <FaPaperPlane className="text-primary-600" size={18} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Send us a Message</h2>
                  <p className="text-gray-500 text-sm">Fill out the form and we'll get back to you</p>
                </div>
              </div>

              <form onSubmit={submit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input id="name" name="name" type="text" required placeholder="John Doe" className={fieldClass} value={form.name} onChange={set("name")} />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input id="email" name="email" type="email" required placeholder="john@example.com" className={fieldClass} value={form.email} onChange={set("email")} />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <select id="subject" name="subject" required className={`${fieldClass} bg-white`} value={form.subject} onChange={set("subject")}>
                    <option value="">Select a subject</option>
                    {SUBJECTS.map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea id="message" name="message" required rows={5} placeholder="How can we help you?" className={`${fieldClass} resize-none`} value={form.message} onChange={set("message")} />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed shadow-sm shadow-primary-600/20"
                >
                  <FaPaperPlane size={14} />
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            <div className="mt-6 bg-primary-50 rounded-2xl p-6 border border-primary-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <FaQuestionCircle className="text-primary-600" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Looking for quick answers?</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Check out our Help Center for frequently asked questions about orders, shipping, returns, and more.
                  </p>
                  <Link to="/help" className="text-primary-600 font-medium text-sm hover:underline inline-flex items-center gap-1">
                    Visit Help Center →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
