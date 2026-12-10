import { Suspense } from "react";

import { HomeCatalog } from "@/components/HomeCatalog";
import {
  fetchDepartments,
  fetchProducts,
  type Department,
  type Product,
} from "@/lib/api";

async function CatalogLoader() {
  let departments: Department[] = [];
  let products: Product[] = [];
  let initialError: string | null = null;

  try {
    [departments, products] = await Promise.all([
      fetchDepartments(),
      fetchProducts(),
    ]);
  } catch (err) {
    initialError =
      err instanceof Error ? err.message : "Could not load catalog from API.";
  }

  return (
    <HomeCatalog
      initialDepartments={departments}
      initialProducts={products}
      initialError={initialError}
    />
  );
}

export default function HomePage() {
  return (
    <main className="flex-1">
      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-5xl px-4 py-8 text-sm text-stone-500 sm:px-6">
            Loading Veg shop catalog...
          </div>
        }
      >
        <CatalogLoader />
      </Suspense>
    </main>
  );
}
