import { formatPriceRupees, type Product } from "@/lib/api";

interface ProductCardProps {
  product: Product;
  departmentName?: string;
}

export function ProductCard({ product, departmentName }: ProductCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4 shadow-xs">
      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-stone-500">
            {departmentName ?? product.department_code}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {product.is_featured && (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                Featured
              </span>
            )}
            {!product.is_in_stock && (
              <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
                Out of stock
              </span>
            )}
          </div>
        </div>

        <h3 className="text-base font-semibold text-stone-900">
          {product.name}
        </h3>
        {product.local_name && (
          <p className="mt-0.5 text-sm text-stone-600">{product.local_name}</p>
        )}
      </div>

      <div className="mt-4 flex items-end justify-between gap-3 border-t border-stone-100 pt-3">
        <div>
          <p className="text-lg font-bold text-emerald-800">
            {formatPriceRupees(product.price_paise)}
          </p>
          <p className="text-xs text-stone-500">per {product.unit}</p>
        </div>

        <button
          type="button"
          disabled
          aria-disabled="true"
          className="cursor-not-allowed rounded-lg border border-stone-200 bg-stone-100 px-3 py-2 text-xs font-medium text-stone-500"
        >
          Next task
        </button>
      </div>
    </article>
  );
}
