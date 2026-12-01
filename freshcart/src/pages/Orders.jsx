import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getUserOrders } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { Empty, ErrorBox, Loader } from "../components/ui";

const badge = (ok, yes, no) => (
  <span className={`rounded-full px-2 py-0.5 text-xs ${ok ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
    {ok ? yes : no}
  </span>
);

export default function Orders() {
  const { user } = useAuth();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["orders", user?.id],
    queryFn: () => getUserOrders(user.id),
    enabled: !!user?.id,
  });

  if (isLoading) return <Loader />;
  if (isError) return <ErrorBox onRetry={refetch} />;

  const orders = Array.isArray(data) ? [...data].reverse() : [];

  if (orders.length === 0) {
    return (
      <Empty title="No orders yet">
        <Link to="/products" className="btn mt-2">
          Start shopping
        </Link>
      </Empty>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">My orders</h1>
      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o._id} className="rounded-lg bg-white p-5 shadow-sm">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
              <div>
                <span className="font-semibold">Order #{o.id}</span>
                <span className="ml-3 text-gray-500">
                  {new Date(o.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {badge(o.isPaid, "Paid", "Unpaid")}
                {badge(o.isDelivered, "Delivered", "Not delivered")}
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs uppercase">
                  {o.paymentMethodType}
                </span>
              </div>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2">
              {o.cartItems.map((item) => (
                <Link key={item._id} to={`/products/${item.product.id}`} className="w-24 shrink-0 text-center">
                  <img src={item.product.imageCover} alt={item.product.title} className="h-20 w-full object-contain" />
                  <p className="line-clamp-1 text-xs">{item.product.title}</p>
                  <p className="text-xs text-gray-500">
                    {item.count} × {item.price}
                  </p>
                </Link>
              ))}
            </div>

            <p className="mt-3 text-right font-semibold">Total: {o.totalOrderPrice} EGP</p>
          </div>
        ))}
      </div>
    </div>
  );
}
