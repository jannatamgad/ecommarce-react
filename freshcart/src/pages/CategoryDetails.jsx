import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getCategory, getProducts, getSubCategories } from "../api/api";
import ProductCard from "../components/ProductCard";
import { Empty, ErrorBox, Loader } from "../components/ui";

export default function CategoryDetails() {
  const { id } = useParams();

  const category = useQuery({ queryKey: ["category", id], queryFn: () => getCategory(id) });
  const subs = useQuery({ queryKey: ["subcategories", id], queryFn: () => getSubCategories(id) });
  const products = useQuery({
    queryKey: ["products", "category", id],
    queryFn: () => getProducts({ "category[in]": id, limit: 40 }),
  });

  if (category.isLoading || products.isLoading) return <Loader />;
  if (category.isError) return <ErrorBox message="Couldn't load this category" onRetry={category.refetch} />;

  const c = category.data.data;
  const items = products.data?.data || [];
  const subItems = subs.data?.data || [];

  return (
    <div>
      <Link to="/categories" className="text-sm text-primary-600 hover:underline">
        &larr; All categories
      </Link>

      <div className="my-6 flex items-center gap-4 rounded-lg bg-white p-6 shadow-sm">
        <img src={c.image} alt={c.name} className="h-24 w-24 rounded-lg object-cover" />
        <div>
          <h1 className="text-2xl font-semibold">{c.name}</h1>
          {subItems.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {subItems.map((s) => (
                <span key={s._id} className="rounded-full bg-green-50 px-3 py-1 text-xs text-primary-600">
                  {s.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {products.isError ? (
        <ErrorBox onRetry={products.refetch} />
      ) : items.length === 0 ? (
        <Empty title="No products in this category yet" />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
