import { Link } from "react-router-dom";
import { FaCheck, FaHeart, FaShoppingCart, FaTrash } from "react-icons/fa";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { errorMessage, removeFromWishlist } from "../api/api";
import { useAddToCart, useCart, useWishlist } from "../hooks/useShop";
import { ErrorBox, Loader } from "../components/ui";

export default function Wishlist() {
  const { data, isLoading, isError, refetch } = useWishlist();
  const { data: cart } = useCart();
  const { add, isPending } = useAddToCart();
  const qc = useQueryClient();

  const remove = useMutation({
    mutationFn: removeFromWishlist,
    onSuccess: () => {
      toast.success("Removed from wishlist");
      qc.invalidateQueries({ queryKey: ["wishlist"] });
    },
    onError: (e) => toast.error(errorMessage(e)),
  });

  if (isLoading) return <Loader />;
  if (isError) return <ErrorBox onRetry={refetch} />;

  const items = data?.data || [];
  const inCart = new Set((cart?.data?.products || []).map((p) => p.product.id || p.product._id));

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Wishlist</span>
          </nav>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
              <FaHeart className="text-red-500" size={20} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Wishlist</h1>
              <p className="text-gray-500 text-sm">
                {items.length} {items.length === 1 ? "item" : "items"} saved
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
              <FaHeart className="text-red-400" size={28} />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Your wishlist is empty</h2>
            <p className="text-gray-500 mt-2">Save products you love and they'll show up here.</p>
            <Link to="/products" className="btn mt-6">Browse Products</Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-100 text-sm font-medium text-gray-500">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Status</div>
              <div className="col-span-2 text-center">Actions</div>
            </div>

            <div className="divide-y divide-gray-100">
              {items.map((p) => {
                const isInCart = inCart.has(p.id);
                const outOfStock = p.quantity === 0;
                return (
                  <div
                    key={p.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 md:px-6 md:py-5 items-center hover:bg-gray-50/50 transition-colors"
                  >
                    <div className="md:col-span-6 flex items-center gap-4">
                      <Link
                        to={`/products/${p.id}`}
                        className="w-20 h-20 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden shrink-0"
                      >
                        <img src={p.imageCover} alt={p.title} className="w-full h-full object-contain p-2" />
                      </Link>
                      <div className="min-w-0">
                        <Link
                          to={`/products/${p.id}`}
                          className="font-medium text-gray-900 hover:text-primary-600 transition-colors line-clamp-2"
                        >
                          {p.title}
                        </Link>
                        {p.category?.name && <p className="text-sm text-gray-400 mt-1">{p.category.name}</p>}
                      </div>
                    </div>

                    <div className="md:col-span-2 flex md:justify-center items-center gap-2">
                      <span className="md:hidden text-sm text-gray-500">Price:</span>
                      <div className="text-right md:text-center">
                        <div className="font-semibold text-gray-900">{p.price} EGP</div>
                      </div>
                    </div>

                    <div className="md:col-span-2 flex md:justify-center">
                      <span className="md:hidden text-sm text-gray-500 mr-2">Status:</span>
                      {isInCart ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary-50 text-primary-700">
                          <FaCheck size={10} />
                          In Cart
                        </span>
                      ) : outOfStock ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-50 text-red-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                          Out of Stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                          In Stock
                        </span>
                      )}
                    </div>

                    <div className="md:col-span-2 flex items-center gap-2 md:justify-center">
                      {isInCart ? (
                        <Link
                          to="/cart"
                          className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
                        >
                          <FaShoppingCart size={13} />
                          <span className="md:hidden lg:inline">View Cart</span>
                        </Link>
                      ) : (
                        <button
                          disabled={isPending || outOfStock}
                          onClick={() => add(p)}
                          className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-50"
                        >
                          <FaShoppingCart size={13} />
                          <span className="md:hidden lg:inline">Add to Cart</span>
                        </button>
                      )}
                      <button
                        disabled={remove.isPending}
                        onClick={() => remove.mutate(p.id)}
                        className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all disabled:opacity-50"
                        title="Remove"
                      >
                        <FaTrash size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between">
          <Link to="/products" className="text-gray-500 hover:text-primary-600 text-sm font-medium transition-colors">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
