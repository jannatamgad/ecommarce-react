import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { changePassword, errorMessage } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { Field } from "../components/ui";

export default function ChangePassword() {
  const [form, setForm] = useState({ currentPassword: "", password: "", rePassword: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login, logout } = useAuth();
  const navigate = useNavigate();

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.currentPassword) e.currentPassword = "Required";
    if (form.password.length < 6) e.password = "At least 6 characters";
    if (form.rePassword !== form.password) e.rePassword = "Passwords don't match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await changePassword(form);
      if (res.token) login(res.token);
      toast.success("Password changed");
      setForm({ currentPassword: "", password: "", rePassword: "" });
      navigate("/");
    } catch (err) {
      toast.error(errorMessage(err));
      if (err?.response?.status === 401) {
        logout();
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-xl lg:p-12">
      <h1 className="mb-6 text-2xl font-semibold">Change password</h1>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Current password" error={errors.currentPassword}>
          <input className="input" type="password" value={form.currentPassword} onChange={set("currentPassword")} />
        </Field>
        <Field label="New password" error={errors.password}>
          <input className="input" type="password" value={form.password} onChange={set("password")} />
        </Field>
        <Field label="Confirm new password" error={errors.rePassword}>
          <input className="input" type="password" value={form.rePassword} onChange={set("rePassword")} />
        </Field>
        <button className="w-full rounded-xl bg-primary-600 px-4 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:bg-primary-700 hover:shadow-xl disabled:opacity-50" disabled={loading}>
          {loading ? "Saving..." : "Update password"}
        </button>
      </form>
    </div>
  );
}
