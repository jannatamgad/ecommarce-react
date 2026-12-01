import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getBrand, getProducts } from "../api/api";
import ProductCard from "../components/ProductCard";
import { Empty, ErrorBox, Loader } from "../components/ui";

export default function BrandDetails() {
  const { id } = useParams();

  const brand = useQuery({ queryKey: ["brand", id], queryFn: () => getBrand(id) });
  const products = useQuery({
    queryKey: ["products", "brand", id],
    queryFn: () => getProducts({ brand: id, limit: 40 }),
  });

  if (brand.isLoading || products.isLoading) return <Loader />;
  if (brand.isError) return <ErrorBox message="Couldn't load this brand" onRetry={brand.refetch} />;

  const b = brand.data.data;
  const items = products.data?.data || [];

  return (
    <div>
      <Link to="/brands" className="text-sm text-primary-600 hover:underline">
        &larr; All brands
      </Link>

      <div className="my-6 flex items-center gap-4 rounded-lg bg-white p-6 shadow-sm">
        <img src={b.image} alt={b.name} className="h-20 w-32 object-contain" />
        <h1 className="text-2xl font-semibold">{b.name}</h1>
      </div>

      {products.isError ? (
        <ErrorBox onRetry={products.refetch} />
      ) : items.length === 0 ? (
        <Empty title="No products for this brand yet" />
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
