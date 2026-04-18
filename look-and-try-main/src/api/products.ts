const API_BASE = "/api/products";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  colors: string[];
  sizes: string[];
  rating: number;
  available: boolean;
  image_url: string;
}

export async function getProducts(category?: string, sort?: string): Promise<Product[]> {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (sort) params.set("sort", sort);

  const res = await fetch(`${API_BASE}?${params}`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function getProduct(id: number): Promise<Product> {
  const res = await fetch(`${API_BASE}/${id}`);
  if (!res.ok) throw new Error("Product not found");
  return res.json();
}
