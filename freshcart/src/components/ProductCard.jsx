import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FaEye, FaHeart, FaPlus, FaStar, FaSyncAlt } from "react-icons/fa";
import { useAddToCart, useToggleWishlist } from "../hooks/useShop";

export default function ProductCard({ product }) {
  const { add, isPending } = useAddToCart();
  const { isWished, toggle } = useToggleWishlist();
  const wished = isWished(product.id);
  const hasDiscount = product.priceAfterDiscount && product.priceAfterDiscount < product.price;
  const rounded = Math.round(product.ratingsAverage || 0);

  return (
    <div className="product-card bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="relative">
        <img
          className="w-full h-60 object-contain bg-white"
          alt={product.title}
          src={product.imageCover}
          loading="lazy"
        />
        <div className="absolute top-3 right-3 flex flex-col space-y-2">
          <button
            onClick={() => toggle(product.id)}
            className={`bg-white h-8 w-8 rounded-full flex items-center justify-center transition shadow-sm hover:text-red-500 ${
              wished ? "text-red-500" : "text-gray-600"
            }`}
            title={wished ? "Remove from wishlist" : "Add to wishlist"}
          >
            <FaHeart size={13} />
          </button>
          <button
            onClick={() => toast("Product comparison isn't available yet")}
            className="bg-white h-8 w-8 rounded-full flex items-center justify-center text-gray-600 hover:text-primary-600 shadow-sm"
            title="Compare"
          >
            <FaSyncAlt size={13} />
          </button>
          <Link
            to={`/products/${product.id}`}
            className="bg-white h-8 w-8 rounded-full flex items-center justify-center text-gray-600 hover:text-primary-600 shadow-sm"
            title="View details"
          >
            <FaEye size={13} />
          </Link>
        </div>
      </div>

      <div className="p-4">
        <div className="text-xs text-gray-500 mb-1">{product.category?.name}</div>
        <h3 className="font-medium mb-1 cursor-pointer" title={product.title}>
          <Link className="line-clamp-2" to={`/products/${product.id}`}>
            {product.title}
          </Link>
        </h3>

        <div className="flex items-center mb-2">
          <div className="flex mr-2 text-yellow-400">
            {[1, 2, 3, 4, 5].map((n) => (
              <FaStar key={n} size={13} className={n <= rounded ? "text-yellow-400" : "text-gray-300"} />
            ))}
          </div>
          <span className="text-xs text-gray-500">
            {product.ratingsAverage} ({product.ratingsQuantity})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            {hasDiscount ? (
              <>
                <span className="text-lg font-bold text-gray-800">{product.priceAfterDiscount} EGP</span>
                <span className="ml-2 text-sm text-gray-400 line-through">{product.price}</span>
              </>
            ) : (
              <span className="text-lg font-bold text-gray-800">{product.price} EGP</span>
            )}
          </div>
          <button
            onClick={() => add(product)}
            disabled={isPending}
            className="h-10 w-10 rounded-full flex items-center justify-center transition bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-70"
            title="Add to cart"
          >
            <FaPlus size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
