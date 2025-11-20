import { apiRequest } from "./client";
import type { Product } from "../data/products";
import { products as localProducts } from "../data/products";

type RawProduct = Record<string, any>;

function toProduct(raw: RawProduct): Product {
  // Asegura compatibilidad con atributos comunes del catálogo FastAPI
  const id = String(raw.id ?? raw._id ?? raw.codigo ?? raw.nombre ?? Math.random());
  const name = String(raw.name ?? raw.nombre ?? "Producto");
  const price = Number(raw.price ?? raw.precio_final ?? raw.precio ?? 0);
  const discount = raw.discount ?? raw.descuento ?? undefined;
  const originalPrice = raw.originalPrice ?? raw.precio_original ?? undefined;
  const image = String(
    raw.image ?? raw.imagen ?? "https://images.unsplash.com/photo-1565058650109-849d383455ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  );
  const category = (raw.category ?? raw.categoria ?? "sala") as Product["category"];
  const reference = raw.reference ?? raw.referencia ?? undefined;
  const description = raw.description ?? raw.descripcion ?? undefined;

  const savingsAmount = raw.savingsAmount ?? (originalPrice && price ? Math.max(originalPrice - price, 0) : undefined);

  return {
    id,
    name,
    price,
    originalPrice,
    savingsAmount,
    discount,
    image,
    category,
    reference,
    description,
  };
}

const ADMIN_PRODUCTS_KEY = "onlyhome:adminProducts";

function readAdminProducts(): Product[] {
  try {
    const raw = localStorage.getItem(ADMIN_PRODUCTS_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr as Product[];
  } catch {
    return [];
  }
}

function addAdminProduct(p: Product) {
  try {
    const current = readAdminProducts();
    const next = [p, ...current];
    localStorage.setItem(ADMIN_PRODUCTS_KEY, JSON.stringify(next));
  } catch {
    // noop
  }
}

export type NewProduct = {
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image?: string;
  category: Product["category"];
  reference?: string;
  description?: string;
};

export async function createProduct(payload: NewProduct): Promise<Product> {
  // En esta fase guardamos localmente y (opcional) intentamos POST al microservicio si está disponible.
  const PLACEHOLDER = "https://images.unsplash.com/photo-1565058650109-849d383455ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";
  const normalizeImage = (u?: string) => {
    const raw = (u || "").trim();
    if (!raw) return PLACEHOLDER;
    // Permitir data URLs
    if (/^data:image\//i.test(raw)) return raw;
    // Aceptar http(s)
    if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
    // Si parece dominio sin protocolo, anteponer https
    if (/^[\w.-]+\.[a-z]{2,}\/?.*/i.test(raw)) return `https://${raw}`;
    // Cualquier otra cosa, placeholder
    return PLACEHOLDER;
  };
  const image = normalizeImage(payload.image);
  const id = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  const savingsAmount = payload.originalPrice && payload.price
    ? Math.max(payload.originalPrice - payload.price, 0)
    : undefined;
  const product: Product = {
    id,
    name: payload.name,
    price: payload.price,
    originalPrice: payload.originalPrice,
    savingsAmount,
    discount: payload.discount,
    image,
    category: payload.category,
    reference: payload.reference,
    description: payload.description,
  };

  // Guardar localmente para que aparezca en el catálogo de usuario.
  addAdminProduct(product);

  // Intentar enviar al microservicio si existe un endpoint compatible.
  try {
    await apiRequest("catalog", "", { method: "POST", body: JSON.stringify(product) });
  } catch {
    // Ignoramos errores del remoto; lo importante es la persistencia local.
  }

  return product;
}

export async function listProducts(): Promise<Product[]> {
  try {
    const data = await apiRequest<RawProduct[] | { items: RawProduct[] }>("catalog", "", {
      method: "GET",
    });
    const items = Array.isArray(data) ? data : (data.items ?? []);
    const remote = items.map(toProduct);
    const admin = readAdminProducts();
    // Merge remoto + admin, evitando duplicados por id
    const seen = new Set<string>();
    const merged: Product[] = [];
    for (const p of [...admin, ...remote]) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        merged.push(p);
      }
    }
    return merged;
  } catch {
    // En fallo remoto, retornamos admin + catálogo local por defecto, admin primero.
    const admin = readAdminProducts();
    const seen = new Set<string>();
    const merged: Product[] = [];
    for (const p of [...admin, ...localProducts]) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        merged.push(p);
      }
    }
    return merged;
  }
}

export async function getProductByName(nombre: string): Promise<Product | null> {
  try {
    const data = await apiRequest<RawProduct>("catalog", `/${encodeURIComponent(nombre)}`, {
      method: "GET",
    });
    return toProduct(data);
  } catch {
    return null;
  }
}