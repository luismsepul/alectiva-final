type Service = "assistant" | "auth" | "catalog" | "order" | "payment";

const env = import.meta.env;

const DEFAULTS: Record<Service, string> = {
  assistant: "http://localhost:8000",
  auth: "http://localhost:8080",
  catalog: "http://localhost:8000/catalogo",
  order: "http://localhost:8082",
  payment: "http://localhost:8081/api/pagos",
};

function baseUrl(service: Service): string {
  switch (service) {
    case "assistant":
      return (env.VITE_ASSISTANT_BASE_URL as string) || DEFAULTS.assistant;
    case "auth":
      return (env.VITE_LOGIN_BASE_URL as string) || DEFAULTS.auth;
    case "catalog":
      return (env.VITE_CATALOG_BASE_URL as string) || DEFAULTS.catalog;
    case "order":
      return (env.VITE_ORDER_BASE_URL as string) || DEFAULTS.order;
    case "payment":
      return (env.VITE_PAYMENT_BASE_URL as string) || DEFAULTS.payment;
    default:
      return "";
  }
}

export async function apiRequest<T>(
  service: Service,
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${baseUrl(service)}${path}`;
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`API error ${res.status}: ${text}`);
  }
  return res.json() as Promise<T>;
}