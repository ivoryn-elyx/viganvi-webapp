export interface Department {
  id: string;
  code: string;
  name: string;
}

export interface Product {
  id: string;
  department_code: string;
  name: string;
  local_name: string | null;
  unit: string;
  price_paise: number;
  image_url: string | null;
  is_featured: boolean;
  is_in_stock: boolean;
  needs_cutoff: boolean;
}

export function getApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  return configured ? configured.replace(/\/+$/, "") : "http://localhost:8000";
}

export function formatPriceRupees(pricePaise: number): string {
  return `₹${(pricePaise / 100).toFixed(2)}`;
}

export async function fetchDepartments(): Promise<Department[]> {
  const res = await fetch(`${getApiBaseUrl()}/departments`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Failed to load departments (${res.status})`);
  }
  return res.json();
}

export async function fetchProducts(params?: {
  department?: string;
  q?: string;
  featured?: boolean;
}): Promise<Product[]> {
  const searchParams = new URLSearchParams();
  if (params?.department) {
    searchParams.set("department", params.department);
  }
  if (params?.q) {
    searchParams.set("q", params.q);
  }
  if (params?.featured !== undefined) {
    searchParams.set("featured", String(params.featured));
  }

  const query = searchParams.toString();
  const url = `${getApiBaseUrl()}/products${query ? `?${query}` : ""}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to load products (${res.status})`);
  }
  return res.json();
}
