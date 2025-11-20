import { apiRequest } from "./client";
import type { Product } from "../data/products";

export interface CartItemPayload {
  productId: string;
  quantity: number;
}

export async function addCartItem(item: CartItemPayload) {
  try {
    return await apiRequest("order", "/cart/items", {
      method: "POST",
      body: JSON.stringify(item),
    });
  } catch {
    return null;
  }
}

export async function updateCartItem(id: string, quantity: number) {
  try {
    return await apiRequest("order", `/cart/items/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify({ quantity }),
    });
  } catch {
    return null;
  }
}

export async function removeCartItem(id: string) {
  try {
    return await apiRequest("order", `/cart/items/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  } catch {
    return null;
  }
}

export async function clearRemoteCart() {
  try {
    return await apiRequest("order", "/cart", {
      method: "DELETE",
    });
  } catch {
    return null;
  }
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  notes?: string;
}

export async function checkout(
  items: Array<{ id: string; quantity: number }>,
  customer?: CustomerInfo
) {
  try {
    return await apiRequest("order", "/checkout", {
      method: "POST",
      body: JSON.stringify({ items, customer }),
    });
  } catch {
    return null;
  }
}