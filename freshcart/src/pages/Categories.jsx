import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../api/api";
import { ErrorBox, Loader } from "../components/ui";

export default function Categories() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  if (isLoading) return <Loader />;
  if (isError) return <ErrorBox onRetry={refetch} />;

  return (
    <div>
      <h1 className="mb-6 text-center text-3xl font-semibold text-primary-600">All categories</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.data.map((c) => (
          <Link
            key={c._id}
            to={`/categories/${c._id}`}
            className="overflow-hidden rounded-lg border border-transparent bg-white shadow-sm transition hover:border-primary-600 hover:shadow-md"
          >
            <img src={c.image} alt={c.name} className="h-64 w-full object-cover" />
            <p className="p-3 text-center text-lg font-medium text-primary-600">{c.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
