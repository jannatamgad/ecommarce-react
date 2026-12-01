import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FaHeart, FaPlus, FaStar } from "react-icons/fa";
import { getProduct, getProducts } from "../api/api";
import { useAddToCart, useToggleWishlist } from "../hooks/useShop";
import ProductCard from "../components/ProductCard";
import { ErrorBox, Loader } from "../components/ui";

export default function ProductDetails() {
  const { id } = useParams();
  const [active, setActive] = useState(null);
  const { add, isPending } = useAddToCart();
  const { isWished, toggle } = useToggleWishlist();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProduct(id),
  });

  const product = data?.data;

  const related = useQuery({
    queryKey: ["products", "related", product?.category?._id],
    queryFn: () => getProducts({ "category[in]": product.category._id, limit: 5 }),
    enabled: !!product?.category?._id,
  });

  if (isLoading) return <Loader />;
  if (isError || !product) return <ErrorBox message="Couldn't load this product" onRetry={refetch} />;

  const images = product.images?.length ? product.images : [product.imageCover];
  const mainImage = active || images[0];
  const relatedItems = (related.data?.data || []).filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="space-y-12">
      <div className="grid gap-8 rounded-lg bg-white p-6 shadow-sm md:grid-cols-2">
        <div>
          <img src={mainImage} alt={product.title} className="h-96 w-full object-contain" />
          <div className="mt-4 flex gap-2 overflow-x-auto">
            {images.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                onClick={() => setActive(src)}
                className={`h-16 w-16 shrink-0 cursor-pointer rounded border object-contain p-1 ${
                  src === mainImage ? "border-primary-600" : "border-gray-200"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <h1 className="text-2xl font-semibold">{product.title}</h1>
          <p className="mt-3 text-gray-600">{product.description}</p>

          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            {product.category && (
              <Link to={`/categories/${product.category._id}`} className="rounded-full bg-green-50 px-3 py-1 text-primary-600">
                {product.category.name}
              </Link>
            )}
            {product.brand && (
              <Link to={`/brands/${product.brand._id}`} className="rounded-full bg-gray-100 px-3 py-1">
                {product.brand.name}
              </Link>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-2xl font-bold">{product.price} EGP</span>
            <span className="flex items-center gap-1 text-gray-600">
              <FaStar className="text-yellow-400" /> {product.ratingsAverage}
              <span className="text-xs text-gray-400">({product.ratingsQuantity})</span>
            </span>
          </div>
          <p className="mt-1 text-sm text-gray-500">In stock: {product.quantity} · Sold: {product.sold}</p>

          <div className="mt-6 flex gap-3">
            <button className="btn flex-1" disabled={isPending} onClick={() => add(product)}>
              <FaPlus size={11} /> Add to cart
            </button>
            <button
              onClick={() => toggle(product.id)}
              className="rounded-md border border-gray-300 px-4 hover:border-red-300"
              aria-label="Toggle wishlist"
            >
              <FaHeart className={isWished(product.id) ? "text-red-500" : "text-gray-300"} />
            </button>
          </div>
        </div>
      </div>

      {relatedItems.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold">Related products</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedItems.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
