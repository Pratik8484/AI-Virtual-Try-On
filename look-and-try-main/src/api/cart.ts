import type { Product } from "./products";

const API_BASE = "/api/cart";

function authHeaders(): Record<string, string> {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
  size: string | null;
  color: string | null;
}

export async function getCart(): Promise<CartItem[]> {
  const res = await fetch(API_BASE, { headers: authHeaders() });
  if (!res.ok) throw new Error("Failed to fetch cart");
  return res.json();
}

export async function addToCart(data: {
  product_id: number;
  quantity?: number;
  size?: string;
  color?: string;
}): Promise<CartItem> {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail || "Failed to add to cart");
  }
  return res.json();
}

export async function removeFromCart(itemId: number): Promise<void> {
  const res = await fetch(`${API_BASE}/${itemId}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error("Failed to remove item");
}

export async function updateQuantity(itemId: number, quantity: number): Promise<void> {
  const res = await fetch(`${API_BASE}/${itemId}/quantity?quantity=${quantity}`, {
    method: "PUT",
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error("Failed to update quantity");
}
