import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaArrowLeft,
  FaCheck,
  FaEnvelope,
  FaKey,
  FaLock,
  FaShieldAlt,
  FaUnlockAlt,
} from "react-icons/fa";
import { forgotPassword, verifyResetCode, resetPassword, errorMessage } from "../api/api";
import Logo from "../components/Logo";

const STEPS = [FaEnvelope, FaKey, FaLock];

const TITLES = [
  ["Forgot Password?", "No worries, we'll send you a reset code"],
  ["Check Your Email", "Enter the reset code we sent to your email"],
  ["Create New Password", "Choose a strong password for your account"],
];

const inputClass =
  "w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all";

const buttonClass =
  "w-full bg-primary-600 text-white py-3 px-4 rounded-xl hover:bg-primary-700 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed";

function Stepper({ step }) {
  return (
    <div className="flex items-center justify-center mb-8">
      {STEPS.map((Icon, i) => {
        const n = i + 1;
        const done = n < step;
        const current = n === step;
        return (
          <div key={n} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                current
                  ? "bg-primary-600 text-white ring-4 ring-primary-100"
                  : done
                    ? "bg-primary-600 text-white"
                    : "bg-gray-100 text-gray-400"
              }`}
            >
              {done ? <FaCheck /> : <Icon />}
            </div>
            {n < STEPS.length && (
              <div
                className={`w-16 h-0.5 mx-2 transition-all duration-300 ${done ? "bg-primary-600" : "bg-gray-200"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}


export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const run = async (fn, onOk) => {
    setLoading(true);
    try {
      await fn();
      onOk();
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    run(
      () => forgotPassword(email),
      () => {
        toast.success("Reset code sent to your email");
        setStep(2);
      },
    );
  };

  const verify = (e) => {
    e.preventDefault();
    run(
      () => verifyResetCode(code),
      () => {
        toast.success("Code verified");
        setStep(3);
      },
    );
  };

  const reset = (e) => {
    e.preventDefault();
    if (password.length < 6) return toast.error("Password must be at least 6 characters");
    run(
      () => resetPassword({ email, newPassword: password }),
      () => {
        toast.success("Password updated, please log in");
        navigate("/login");
      },
    );
  };

  const [title, subtitle] = TITLES[step - 1];

  return (
    <div className="container py-16 mx-auto px-4" id="forgot-password-section">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        {/* Left: illustration */}
        <div className="hidden lg:block">
          <div className="text-center space-y-6">
            <div className="w-full h-96 bg-gradient-to-br from-primary-50 via-green-50 to-emerald-50 rounded-2xl shadow-lg flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-8 left-8 w-24 h-24 rounded-full bg-primary-100/50"></div>
              <div className="absolute bottom-12 right-10 w-32 h-32 rounded-full bg-green-100/50"></div>
              <div className="absolute top-20 right-20 w-16 h-16 rounded-full bg-emerald-100/50"></div>
              <div className="relative flex flex-col items-center gap-6 z-10">
                <div className="w-28 h-28 rounded-3xl bg-white shadow-xl flex items-center justify-center rotate-3 hover:rotate-0 transition-transform duration-300">
                  <div className="w-20 h-20 rounded-2xl bg-primary-100 flex items-center justify-center">
                    <FaKey className="text-primary-600" size={32} />
                  </div>
                </div>
                <div className="absolute -left-16 top-4 w-14 h-14 rounded-xl bg-white shadow-lg flex items-center justify-center -rotate-12">
                  <FaEnvelope className="text-primary-500" size={22} />
                </div>
                <div className="absolute -right-16 top-8 w-14 h-14 rounded-xl bg-white shadow-lg flex items-center justify-center rotate-12">
                  <FaLock className="text-primary-500" size={22} />
                </div>
                <div className="flex gap-3">
                  <div className="w-3 h-3 rounded-full bg-primary-400 animate-pulse"></div>
                  <div className="w-3 h-3 rounded-full bg-primary-500 animate-pulse [animation-delay:150ms]"></div>
                  <div className="w-3 h-3 rounded-full bg-primary-600 animate-pulse [animation-delay:300ms]"></div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-gray-800">Reset Your Password</h2>
              <p className="text-lg text-gray-600">
                Don't worry, it happens to the best of us. We'll help you get back into your account in no time.
              </p>
              <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
                <div className="flex items-center"><FaEnvelope className="text-primary-600 mr-2" />Email Verification</div>
                <div className="flex items-center"><FaShieldAlt className="text-primary-600 mr-2" />Secure Reset</div>
                <div className="flex items-center"><FaLock className="text-primary-600 mr-2" />Encrypted</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: form card */}
        <div className="w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-4">
                <Logo className="text-3xl" />
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">{title}</h1>
              <p className="text-gray-600">{subtitle}</p>
            </div>

            <Stepper step={step} />

            {step === 1 && (
              <form onSubmit={sendEmail} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      id="email"
                      className={inputClass}
                      placeholder="Enter your email address"
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
                <button type="submit" className={buttonClass} disabled={loading}>
                  {loading ? "Sending..." : "Send Reset Code"}
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={verify} className="space-y-6">
                <div>
                  <label htmlFor="code" className="block text-sm font-semibold text-gray-700 mb-2">
                    Reset Code
                  </label>
                  <div className="relative">
                    <input
                      id="code"
                      className={inputClass}
                      placeholder="Enter the reset code"
                      name="code"
                      required
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                    />
                    <FaKey className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
                <button type="submit" className={buttonClass} disabled={loading}>
                  {loading ? "Verifying..." : "Verify Code"}
                </button>
              </form>
            )}

            {step === 3 && (
              <form onSubmit={reset} className="space-y-6">
                <div>
                  <label htmlFor="newPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      id="newPassword"
                      className={inputClass}
                      placeholder="Enter your new password"
                      type="password"
                      name="newPassword"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <FaUnlockAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
                <button type="submit" className={buttonClass} disabled={loading}>
                  {loading ? "Saving..." : "Reset Password"}
                </button>
              </form>
            )}

            <div className="text-center mt-6">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
              >
                <FaArrowLeft size={12} />
                Back to Sign In
              </Link>
            </div>

            <div className="text-center mt-8 pt-6 border-t border-gray-100">
              <p className="text-gray-600">
                Remember your password?{" "}
                <Link to="/login" className="text-primary-600 hover:text-primary-700 font-semibold transition-colors">
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
