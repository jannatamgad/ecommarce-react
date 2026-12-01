export function Loader({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-gray-500">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-primary-600" />
      <p className="mt-3 text-sm">{label}</p>
    </div>
  );
}

export function ErrorBox({ message = "Something went wrong", onRetry }) {
  return (
    <div className="rounded-md border border-red-200 bg-red-50 p-6 text-center text-red-600">
      <p>{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn mt-3">
          Try again
        </button>
      )}
    </div>
  );
}

export function Empty({ title, children }) {
  return (
    <div className="rounded-md bg-white p-10 text-center shadow-sm">
      <h2 className="text-xl font-semibold">{title}</h2>
      {children && <div className="mt-3 text-gray-500">{children}</div>}
    </div>
  );
}

export function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-gray-700">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function Pagination({ page, pages, onChange }) {
  if (!pages || pages <= 1) return null;
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
      <button className="btn-outline" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Prev
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          className={`h-9 w-9 rounded-md border text-sm ${
            n === page ? "border-primary-600 bg-primary-600 text-white" : "border-gray-300 bg-white hover:border-primary-600"
          }`}
        >
          {n}
        </button>
      ))}
      <button className="btn-outline" disabled={page >= pages} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </div>
  );
}
