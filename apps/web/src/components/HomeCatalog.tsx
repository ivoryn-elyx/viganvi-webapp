"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { ProductCard } from "@/components/ProductCard";
import {
  fetchDepartments,
  fetchProducts,
  type Department,
  type Product,
} from "@/lib/api";

interface HomeCatalogProps {
  initialDepartments: Department[];
  initialProducts: Product[];
  initialError?: string | null;
}

export function HomeCatalog({
  initialDepartments,
  initialProducts,
  initialError = null,
}: HomeCatalogProps) {
  const [departments, setDepartments] = useState<Department[]>(initialDepartments);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedDepartment, setSelectedDepartment] = useState<string>("");
  const [searchInput, setSearchInput] = useState<string>("");
  const [activeQuery, setActiveQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(initialError);
  const requestIdRef = useRef(0);

  const departmentNamesByCode = useMemo(() => {
    const map: Record<string, string> = {};
    for (const dept of departments) {
      map[dept.code] = dept.name;
    }
    return map;
  }, [departments]);

  const featuredProducts = useMemo(
    () => products.filter((product) => product.is_featured && product.is_in_stock),
    [products]
  );

  const isFiltered = Boolean(selectedDepartment || activeQuery);

  async function loadFilteredProducts(department: string, query: string) {
    const requestId = ++requestIdRef.current;
    setLoading(true);
    setError(null);
    try {
      const nextProducts = await fetchProducts({
        department: department || undefined,
        q: query || undefined,
      });
      if (requestId === requestIdRef.current) {
        setProducts(nextProducts);
      }
    } catch (err) {
      if (requestId === requestIdRef.current) {
        setError(err instanceof Error ? err.message : "Could not load products.");
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }

  // Fallback client load if initial server-side fetch failed when the page opened.
  useEffect(() => {
    if (!initialError) return;
    let cancelled = false;
    async function retryInitialLoad() {
      setLoading(true);
      try {
        const [depts, prods] = await Promise.all([
          fetchDepartments(),
          fetchProducts(),
        ]);
        if (!cancelled) {
          setDepartments(depts);
          setProducts(prods);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Could not connect to the API."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    retryInitialLoad();
    return () => {
      cancelled = true;
    };
  }, [initialError]);

  function handleSearchChange(value: string) {
    setSearchInput(value);
    const trimmed = value.trim();
    setActiveQuery(trimmed);
    void loadFilteredProducts(selectedDepartment, trimmed);
  }

  function handleSearchSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = searchInput.trim();
    setActiveQuery(trimmed);
    void loadFilteredProducts(selectedDepartment, trimmed);
  }

  function handleDepartmentClick(code: string) {
    const nextDepartment = selectedDepartment === code ? "" : code;
    setSelectedDepartment(nextDepartment);
    void loadFilteredProducts(nextDepartment, activeQuery);
  }

  function handleResetFilters() {
    setSelectedDepartment("");
    setSearchInput("");
    setActiveQuery("");
    void loadFilteredProducts("", "");
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-6 border-b border-stone-200 pb-5">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
          Veg shop
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          Fresh vegetables, cut vegetables, and batter delivered to your slot.
        </p>
      </header>

      <section aria-label="Search and departments" className="mb-8 space-y-4">
        <form
          onSubmit={handleSearchSubmit}
          className="flex flex-col gap-2 sm:flex-row"
        >
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <input
            id="product-search"
            name="q"
            type="search"
            value={searchInput}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Search by product or local name (e.g. maavu, thakkali)"
            className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-600 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800 sm:w-auto"
          >
            Search
          </button>
        </form>

        <nav
          aria-label="Departments"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => handleDepartmentClick("")}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              selectedDepartment === ""
                ? "bg-emerald-700 text-white"
                : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
            }`}
          >
            All
          </button>
          {departments.map((department) => {
            const active = selectedDepartment === department.code;
            return (
              <button
                key={department.id}
                type="button"
                onClick={() => handleDepartmentClick(department.code)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-emerald-700 text-white"
                    : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
                }`}
              >
                {department.name}
              </button>
            );
          })}
        </nav>
      </section>

      {error && (
        <div
          role="alert"
          className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      {!isFiltered && featuredProducts.length > 0 && (
        <section aria-labelledby="featured-heading" className="mb-10">
          <div className="mb-3 flex items-center justify-between">
            <h2
              id="featured-heading"
              className="text-lg font-semibold text-stone-900"
            >
              Featured
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard
                key={`featured-${product.id}`}
                product={product}
                departmentName={departmentNamesByCode[product.department_code]}
              />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="products-heading">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2
            id="products-heading"
            className="text-lg font-semibold text-stone-900"
          >
            {activeQuery
              ? `Search results for "${activeQuery}"`
              : selectedDepartment
                ? (departmentNamesByCode[selectedDepartment] ?? "Products")
                : "All products"}
          </h2>
          {isFiltered && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-sm font-medium text-emerald-700 hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {loading ? (
          <p className="text-sm text-stone-500">Loading products...</p>
        ) : products.length === 0 ? (
          <div className="rounded-xl border border-stone-200 bg-white p-6 text-center text-sm text-stone-600">
            No matching products found.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                departmentName={departmentNamesByCode[product.department_code]}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
