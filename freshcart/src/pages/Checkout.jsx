import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createCashOrder, createCheckoutSession, errorMessage } from "../api/api";
import { useCart } from "../hooks/useShop";
import { Empty, Field, Loader } from "../components/ui";

export default function Checkout() {
  const { data, isLoading } = useCart();
  const [form, setForm] = useState({ details: "", phone: "", city: "" });
  const [errors, setErrors] = useState({});
  const [method, setMethod] = useState("cash");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const qc = useQueryClient();

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  if (isLoading) return <Loader />;

  const cartId = data?.cartId || data?.data?._id;
  if (!cartId || !data?.data?.products?.length) {
    return (
      <Empty title="Nothing to check out">
        <Link to="/products" className="btn mt-2">
          Go shopping
        </Link>
      </Empty>
    );
  }

  const validate = () => {
    const e = {};
    if (!form.details.trim()) e.details = "Address details are required";
    if (!/^01[0125][0-9]{8}$/.test(form.phone)) e.phone = "Enter a valid Egyptian phone number";
    if (!form.city.trim()) e.city = "City is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      if (method === "cash") {
        await createCashOrder({ cartId, shippingAddress: form });
        toast.success("Order placed! Pay on delivery.");
        qc.invalidateQueries({ queryKey: ["cart"] });
        navigate("/allorders");
      } else {
        const res = await createCheckoutSession({ cartId, shippingAddress: form });
        window.location.href = res.session.url; 
      }
    } catch (err) {
      toast.error(errorMessage(err));
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-5">
      <form onSubmit={submit} className="space-y-4 rounded-lg bg-white p-6 shadow-sm md:col-span-3">
        <h1 className="text-2xl font-semibold">Shipping details</h1>
        <Field label="Address" error={errors.details}>
          <textarea className="input" rows={3} value={form.details} onChange={set("details")} />
        </Field>
        <Field label="Phone" error={errors.phone}>
          <input className="input" type="tel" value={form.phone} onChange={set("phone")} />
        </Field>
        <Field label="City" error={errors.city}>
          <input className="input" value={form.city} onChange={set("city")} />
        </Field>

        <div>
          <p className="mb-2 text-sm font-medium text-gray-700">Payment method</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["cash", "Cash on delivery"],
              ["online", "Pay online"],
            ].map(([value, label]) => (
              <label
                key={value}
                className={`cursor-pointer rounded-md border p-3 text-center text-sm ${
                  method === value ? "border-primary-600 bg-green-50 text-primary-600" : "border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="method"
                  className="sr-only"
                  checked={method === value}
                  onChange={() => setMethod(value)}
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        <button className="btn w-full" disabled={loading}>
          {loading ? "Processing..." : method === "cash" ? "Place order" : "Continue to payment"}
        </button>
      </form>

      <aside className="h-fit rounded-lg bg-white p-6 shadow-sm md:col-span-2">
        <h2 className="mb-4 text-lg font-semibold">Summary</h2>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Items</span>
          <span>{data.numOfCartItems}</span>
        </div>
        <div className="mt-2 flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span>{data.data.totalCartPrice} EGP</span>
        </div>
      </aside>
    </div>
  );
}
