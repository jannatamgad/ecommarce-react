import { Link } from "react-router-dom";
import {
  FaLock,
  FaMinus,
  FaPlus,
  FaShoppingCart,
  FaSignInAlt,
  FaTrash,
  FaTrashAlt,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useCart, useClearCart, useRemoveFromCart, useUpdateCart } from "../hooks/useShop";
import { Loader } from "../components/ui";

export default function Cart() {
  const { token } = useAuth();
  const { data, isLoading, isError } = useCart();
  const update = useUpdateCart();
  const remove = useRemoveFromCart();
  const clear = useClearCart();

  if (isLoading) return <Loader />;

  
  const products = isError ? [] : data?.data?.products || [];
  const busy = update.isPending || remove.isPending || clear.isPending;
  const itemsLabel = `${products.length} ${products.length === 1 ? "item" : "items"}`;
  const total = data?.data?.totalCartPrice || 0;

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link to="/" className="hover:text-primary-600 transition">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Shopping Cart</span>
          </nav>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <span className="bg-primary-600 text-white w-12 h-12 rounded-xl flex items-center justify-center">
              <FaShoppingCart size={20} />
            </span>
            Shopping Cart
          </h1>
          {products.length > 0 && (
            <p className="text-gray-500 mt-2">
              You have <span className="font-semibold text-primary-600">{itemsLabel}</span> in your cart
            </p>
          )}
        </div>

        {products.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary-50 flex items-center justify-center">
              <FaShoppingCart className="text-primary-600" size={28} />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Your cart is empty</h2>
            <p className="text-gray-500 mt-2">Looks like you haven't added anything yet.</p>
            <Link to="/products" className="btn mt-6">Start Shopping</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {products.map(({ product, count, price }) => (
                  <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5">
                    <div className="flex gap-4 sm:gap-6">
                      <Link to={`/products/${product.id}`} className="relative shrink-0 group">
                        <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl bg-gray-50 p-3 border border-gray-100 overflow-hidden">
                          <img
                            src={product.imageCover}
                            alt={product.title}
                            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                      </Link>

                      <div className="flex-1 min-w-0 flex flex-col">
                        <div className="mb-3">
                          <Link to={`/products/${product.id}`} className="group/title">
                            <h3 className="font-semibold text-gray-900 group-hover/title:text-primary-600 transition-colors leading-relaxed text-base sm:text-lg">
                              {product.title}
                            </h3>
                          </Link>
                          {product.category?.name && (
                            <div className="flex items-center gap-2 mt-2">
                              <span className="inline-block px-2.5 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-full">
                                {product.category.name}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="mb-4">
                          <span className="text-primary-600 font-bold text-lg">{price} EGP</span>
                        </div>

                        <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-200">
                            <button
                              disabled={busy || count <= 1}
                              onClick={() => update.mutate({ productId: product.id, count: count - 1 })}
                              className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-gray-500 hover:text-gray-700 disabled:opacity-40 transition-all"
                              aria-label="Decrease quantity"
                            >
                              <FaMinus size={10} />
                            </button>
                            <span className="w-12 text-center font-bold text-gray-900">{count}</span>
                            <button
                              disabled={busy}
                              onClick={() => update.mutate({ productId: product.id, count: count + 1 })}
                              className="h-8 w-8 rounded-lg bg-primary-600 shadow-sm flex items-center justify-center text-white hover:bg-primary-700 disabled:opacity-60 transition-all"
                              aria-label="Increase quantity"
                            >
                              <FaPlus size={10} />
                            </button>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-xs text-gray-400 mb-0.5">Total</p>
                              <p className="text-xl font-bold text-gray-900">
                                {price * count} <span className="text-sm font-medium text-gray-400">EGP</span>
                              </p>
                            </div>
                            <button
                              disabled={busy}
                              onClick={() => remove.mutate(product.id)}
                              className="h-10 w-10 rounded-xl border border-red-200 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white hover:border-red-500 flex items-center justify-center transition-all duration-200 disabled:opacity-60"
                              title="Remove item"
                            >
                              <FaTrash size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
                <Link to="/" className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center gap-2">
                  <span>←</span> Continue Shopping
                </Link>
                <button
                  disabled={busy}
                  onClick={() => clear.mutate()}
                  className="group flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 transition-colors"
                >
                  <FaTrashAlt size={13} />
                  <span>Clear all items</span>
                </button>
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-4">
                <div className="bg-gray-900 p-5">
                  <h2 className="text-white font-bold text-lg">Order Summary</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({itemsLabel})</span>
                    <span className="font-semibold">{total} EGP</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="text-green-600 font-medium">Calculated at checkout</span>
                  </div>
                  <hr className="border-gray-200" />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Estimated Total</span>
                    <span className="text-primary-600">{total} EGP</span>
                  </div>

                  {token ? (
                    <div className="pt-4">
                      <Link
                        to="/checkout"
                        className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white py-3.5 rounded-xl font-semibold hover:bg-primary-700 transition-all"
                      >
                        <FaLock size={14} />
                        Proceed to Checkout
                      </Link>
                    </div>
                  ) : (
                    <>
                      <div className="pt-4 space-y-3">
                        <Link
                          to="/login?redirect=/cart"
                          className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white py-3.5 rounded-xl font-semibold hover:bg-primary-700 transition-all"
                        >
                          <FaSignInAlt size={14} />
                          Login to Checkout
                        </Link>
                        <p className="text-xs text-gray-400 text-center">
                          Don't have an account?{" "}
                          <Link to="/signup?redirect=/cart" className="text-primary-600 hover:underline">
                            Sign up
                          </Link>
                        </p>
                      </div>
                      <div className="pt-4 border-t border-gray-100 space-y-2">
                        <p className="text-xs text-gray-500">✓ Your cart items will be saved</p>
                        <p className="text-xs text-gray-500">✓ Track your orders easily</p>
                        <p className="text-xs text-gray-500">✓ Access exclusive member deals</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
