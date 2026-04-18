import type { Product } from "./products";

const API_BASE = "/api/tryon";

export interface TryOnResult {
  id: number;
  result_url: string;
  photo_url: string;
  product: Product;
  created_at: string;
}

function authHeaders(): Record<string, string> {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function createTryOn(photoId: number, productId: number): Promise<TryOnResult> {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ photo_id: photoId, product_id: productId }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail || "Try-on failed");
  }
  return res.json();
}

export async function getTryOnHistory(): Promise<TryOnResult[]> {
  const res = await fetch(`${API_BASE}/history`, { headers: authHeaders() });
  if (!res.ok) throw new Error("Failed to fetch history");
  return res.json();
}
