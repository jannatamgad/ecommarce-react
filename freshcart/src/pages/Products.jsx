import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FaBoxOpen } from "react-icons/fa";
import { getBrand, getCategory, getProducts } from "../api/api";
import ProductCard from "../components/ProductCard";
import { Empty, ErrorBox, Loader, Pagination } from "../components/ui";

const LIMIT = 40;

export default function Products() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category");
  const brand = params.get("brand");
  const sort = params.get("sort");
  const search = (params.get("search") || "").trim();
  const [page, setPage] = useState(1);

  const brandInfo = useQuery({ queryKey: ["brand", brand], queryFn: () => getBrand(brand), enabled: !!brand });
  const categoryInfo = useQuery({ queryKey: ["category", category], queryFn: () => getCategory(category), enabled: !!category });

  // The API has no text search: when searching we load a large page and filter by title here.
  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ["products", { page, category, brand, sort, searching: !!search }],
    queryFn: () =>
      getProducts({
        ...(search ? { limit: 200 } : { page, limit: LIMIT }),
        ...(category ? { "category[in]": category } : {}),
        ...(brand ? { brand } : {}),
        ...(sort === "newest" ? { sort: "-createdAt" } : {}),
      }),
    placeholderData: (prev) => prev,
  });

  const items = (data?.data || []).filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  const filterName = brandInfo.data?.data?.name || categoryInfo.data?.data?.name;
  const title = search ? `Results for “${search}”` : filterName || (sort === "newest" ? "New Arrivals" : "All Products");
  const subtitle = search
    ? "Products matching your search"
    : filterName
      ? `Browse everything in ${filterName}`
      : sort === "newest"
        ? "Our latest arrivals"
        : "Explore our complete product collection";

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
        <div className="container mx-auto px-4 py-10 sm:py-14">
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6 flex-wrap">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-white/40">/</span>
            <span className="text-white font-medium">{filterName ? "Products" : title}</span>
            {filterName && (
              <>
                <span className="text-white/40">/</span>
                <span className="text-white font-medium">{filterName}</span>
              </>
            )}
          </nav>
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
              <FaBoxOpen size={26} />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h1>
              <p className="text-white/80 mt-1">{subtitle}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {isLoading ? (
          <Loader />
        ) : isError ? (
          <ErrorBox onRetry={refetch} />
        ) : items.length === 0 ? (
          <Empty title="No products found">
            <button className="btn mt-2" onClick={() => { setPage(1); setParams({}); }}>
              Show all products
            </button>
          </Empty>
        ) : (
          <>
            <div className="mb-6 text-sm text-gray-500">
              Showing {items.length} {items.length === 1 ? "product" : "products"}
            </div>
            <div
              className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 ${
                isFetching ? "opacity-70" : ""
              }`}
            >
              {items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </>
        )}

        {!search && (
          <Pagination
            page={page}
            pages={data?.metadata?.numberOfPages}
            onChange={(n) => {
              setPage(n);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}
      </div>
    </div>
  );
}
