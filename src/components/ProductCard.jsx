const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

function PlaceholderImage({ name }) {
  return (
    <div className="flex h-44 w-full items-center justify-center rounded-xl bg-slate-100">
      <svg className="h-16 w-16 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V6a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 6v10.5m-18 0l4.5-4.5a2.25 2.25 0 013.182 0l1.636 1.636a2.25 2.25 0 003.182 0L21 8.25M3 16.5l4.5 4.5h9l4.5-4.5M8.25 8.25h.008v.008H8.25V8.25z" />
      </svg>
      <span className="sr-only">{name}</span>
    </div>
  );
}

export default function ProductCard({ product }) {
  const isInStock = product.stockQuantity > 0;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <PlaceholderImage name={product.name} />

      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
        <p className="mt-2 text-sm text-slate-600">{product.description || "No description available."}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-brand-700">{currencyFormatter.format(product.price ?? 0)}</span>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${isInStock ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
            {isInStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        <button
          type="button"
          disabled={!isInStock}
          className="mt-5 inline-flex items-center justify-center rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
