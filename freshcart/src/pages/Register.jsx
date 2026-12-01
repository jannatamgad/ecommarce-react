import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { FaFacebook, FaGoogle, FaShieldAlt, FaShippingFast, FaStar, FaUserPlus } from "react-icons/fa";
import { signup, errorMessage } from "../api/api";

const empty = { name: "", email: "", password: "", rePassword: "", phone: "", terms: false };

const features = [
  [FaStar, "Premium Quality", "Premium quality products sourced from trusted suppliers."],
  [FaShippingFast, "Fast Delivery", "Same-day delivery available in most areas"],
  [FaShieldAlt, "Secure Shopping", "Your data and payments are completely secure"],
];


function strengthOf(password) {
  if (!password) return { score: 0, label: "Weak", bar: "bg-red-500", width: "0%" };
  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return [
    { label: "Weak", bar: "bg-red-500", width: "25%" },
    { label: "Weak", bar: "bg-red-500", width: "25%" },
    { label: "Fair", bar: "bg-orange-400", width: "50%" },
    { label: "Good", bar: "bg-yellow-400", width: "75%" },
    { label: "Strong", bar: "bg-primary-600", width: "100%" },
  ].map((s) => ({ ...s, score }))[score];
}

const labelClass = "font-medium text-gray-700";
const inputClass =
  "w-full rounded-md border border-gray-400/40 px-3 py-2 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all";

function Error({ children }) {
  return children ? <p className="text-sm text-red-500">{children}</p> : null;
}

export default function Register() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get("redirect");

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const strength = strengthOf(form.password);

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 3) e.name = "Name must be at least 3 characters";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (form.password.length < 8) e.password = "Password must be at least 8 characters";
    else if (!/\d/.test(form.password) || !/[^A-Za-z0-9]/.test(form.password))
      e.password = "Password must include numbers and symbols";
    if (form.rePassword !== form.password) e.rePassword = "Passwords don't match";
    if (!/^\+?[0-9\s-]{8,15}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    if (!form.terms) e.terms = "You must accept the terms to continue";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const { name, email, password, rePassword, phone } = form;
      await signup({ name: name.trim(), email, password, rePassword, phone: phone.replace(/[\s-]/g, "") });
      toast.success("Account created, please log in");
      const safe = redirect && redirect.startsWith("/") && !redirect.startsWith("//");
      navigate(safe ? `/login?redirect=${encodeURIComponent(redirect)}` : "/login");
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const social = (name) => () => toast(`${name} sign-up isn't available in this demo`);

  return (
    <main className="py-10">
      <div className="container max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 p-4">
        {/* Left: pitch */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900">
            Welcome to <span className="text-primary-600">FreshCart</span>
          </h1>
          <p className="text-xl mt-2 mb-4">
            Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
          </p>

          <ul className="space-y-6 my-8">
            {features.map(([Icon, title, text]) => (
              <li key={title} className="flex items-start gap-4">
                <div className="size-12 text-lg bg-primary-200 text-primary-600 rounded-full flex justify-center items-center shrink-0">
                  <Icon />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
                  <p className="text-gray-600">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="bg-white shadow-sm p-4 rounded-md">
            <div className="flex items-center gap-4 mb-4">
              <div className="size-12 rounded-full bg-primary-200 text-primary-700 font-semibold flex items-center justify-center">
                SJ
              </div>
              <div>
                <h3 className="text-gray-900">Sarah Johnson</h3>
                <div className="flex text-yellow-300">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <FaStar key={n} size={14} />
                  ))}
                </div>
              </div>
            </div>
            <blockquote>
              <p className="italic text-gray-600">
                "FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the
                delivery is always on time. Highly recommend!"
              </p>
            </blockquote>
          </div>
        </div>

        {/* Right: form */}
        <div className="bg-white rounded-2xl shadow-lg px-6 py-10">
          <h2 className="text-center text-3xl font-semibold mb-2 text-gray-900">Create Your Account</h2>
          <p className="text-center">Start your fresh journey with us today</p>

          <div className="flex gap-2 my-10">
            <button
              type="button"
              onClick={social("Google")}
              className="grow flex justify-center items-center gap-2 rounded-lg border border-gray-300 hover:bg-gray-100 px-4 py-2 font-semibold transition-colors"
            >
              <FaGoogle className="text-red-500" />
              <span>Google</span>
            </button>
            <button
              type="button"
              onClick={social("Facebook")}
              className="grow flex justify-center items-center gap-2 rounded-lg border border-gray-300 hover:bg-gray-100 px-4 py-2 font-semibold transition-colors"
            >
              <FaFacebook className="text-blue-600" />
              <span>Facebook</span>
            </button>
          </div>

          <div className="relative w-full h-0.5 bg-gray-300/30 my-4 flex items-center before:content-['or'] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:bg-white before:px-4">
            <span className="sr-only">or</span>
          </div>

          <form className="space-y-7" noValidate onSubmit={submit}>
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className={labelClass}>Name*</label>
              <input id="name" name="name" type="text" placeholder="Ali" className={inputClass} value={form.name} onChange={set("name")} />
              <Error>{errors.name}</Error>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className={labelClass}>Email*</label>
              <input id="email" name="email" type="email" autoComplete="email" placeholder="ali@example.com" className={inputClass} value={form.email} onChange={set("email")} />
              <Error>{errors.email}</Error>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="password" className={labelClass}>Password*</label>
              <input id="password" name="password" type="password" autoComplete="new-password" placeholder="create a strong password" className={inputClass} value={form.password} onChange={set("password")} />
              {form.password && (
                <div className="flex items-center gap-2">
                  <div className="grow h-1 bg-gray-200 rounded-md overflow-hidden" role="progressbar">
                    <div className={`${strength.bar} h-full transition-all duration-300 ease-out`} style={{ width: strength.width }} />
                  </div>
                  <span className="text-sm font-medium min-w-[50px]">{strength.label}</span>
                </div>
              )}
              <p className="text-gray-500 text-xs">Must be at least 8 characters with numbers and symbols</p>
              <Error>{errors.password}</Error>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="rePassword" className={labelClass}>Confirm Password*</label>
              <input id="rePassword" name="rePassword" type="password" autoComplete="new-password" placeholder="confirm your password" className={inputClass} value={form.rePassword} onChange={set("rePassword")} />
              <Error>{errors.rePassword}</Error>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className={labelClass}>Phone Number*</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 234 567 8900" className={inputClass} value={form.phone} onChange={set("phone")} />
              <Error>{errors.phone}</Error>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <input id="terms" name="terms" type="checkbox" className="size-4 accent-primary-600" checked={form.terms} onChange={set("terms")} />
                <label htmlFor="terms" className="ms-2">
                  I agree to the{" "}
                  <Link className="text-primary-600 hover:underline" to="/terms">Terms of Service</Link> and{" "}
                  <Link className="text-primary-600 hover:underline" to="/privacy-policy">Privacy Policy</Link> *
                </label>
              </div>
              <Error>{errors.terms}</Error>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex justify-center items-center gap-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 font-semibold transition-colors"
            >
              <FaUserPlus />
              <span>{loading ? "Creating account..." : "Create My Account"}</span>
            </button>
          </form>

          <p className="border-t pt-10 border-gray-300/30 my-4 text-center">
            Already have an account?{" "}
            <Link className="text-primary-600 hover:underline font-medium" to="/login">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
