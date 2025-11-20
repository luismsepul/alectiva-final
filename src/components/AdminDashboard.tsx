import { Shield, Package, ShoppingCart, Image, Users } from "lucide-react";
import { useState } from "react";
import { createProduct, type NewProduct } from "../api/catalog";
import type { Product } from "../data/products";

interface AdminDashboardProps {
  isAdmin?: boolean;
}

export function AdminDashboard({ isAdmin }: AdminDashboardProps) {
  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-xl mx-auto bg-white rounded-lg shadow-sm border p-8 text-center">
          <Shield className="mx-auto size-8 text-red-500 mb-4" />
          <h2 className="mb-2">Acceso restringido</h2>
          <p className="text-gray-600">No tienes permisos de administrador.</p>
        </div>
      </div>
    );
  }

  const [form, setForm] = useState<NewProduct>({
    name: "",
    price: 0,
    originalPrice: undefined,
    discount: undefined,
    image: "",
    category: "sala",
    reference: "",
    description: "",
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaved(null);
    setSaving(true);
    try {
      const created = await createProduct({
        ...form,
        price: Number(form.price),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
        discount: form.discount ? Number(form.discount) : undefined,
      });
      setSaved(created);
      // Reset básico del formulario
      setForm({
        name: "",
        price: 0,
        originalPrice: undefined,
        discount: undefined,
        image: "",
        category: "sala",
        reference: "",
        description: "",
      });
    } catch (err) {
      setError("No se pudo crear el producto.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-8">
        <h1 className="text-2xl">Panel de Administración</h1>
        <p className="text-gray-600">Gestiona los recursos de Only Home.</p>
      </div>

      {/* Formulario de creación de productos */}
      <div className="bg-white rounded-lg shadow-sm border p-6 max-w-2xl">
        <h2 className="mb-4">Crear producto</h2>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
          <div className="md:col-span-2">
            <label className="text-sm">Nombre</label>
            <input
              className="mt-1 w-full px-3 py-2 border rounded"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="text-sm">Precio</label>
            <input
              type="number"
              className="mt-1 w-full px-3 py-2 border rounded"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
              required
            />
          </div>
          <div>
            <label className="text-sm">Precio original</label>
            <input
              type="number"
              className="mt-1 w-full px-3 py-2 border rounded"
              value={form.originalPrice ?? ""}
              onChange={(e) => setForm({ ...form, originalPrice: Number(e.target.value) || undefined })}
            />
          </div>
          <div>
            <label className="text-sm">Descuento (%)</label>
            <input
              type="number"
              className="mt-1 w-full px-3 py-2 border rounded"
              value={form.discount ?? ""}
              onChange={(e) => setForm({ ...form, discount: Number(e.target.value) || undefined })}
            />
          </div>
          <div>
            <label className="text-sm">Categoría</label>
            <select
              className="mt-1 w-full px-3 py-2 border rounded"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as Product["category"] })}
            >
              <option value="sala">Muebles de Sala</option>
              <option value="comedores">Comedores</option>
              <option value="dormitorios">Dormitorios</option>
              <option value="estudio">Estudio</option>
              <option value="decoracion">Decoración</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="text-sm">Imagen (URL)</label>
            <input
              className="mt-1 w-full px-3 py-2 border rounded"
              value={form.image ?? ""}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm">Referencia</label>
            <input
              className="mt-1 w-full px-3 py-2 border rounded"
              value={form.reference ?? ""}
              onChange={(e) => setForm({ ...form, reference: e.target.value })}
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm">Descripción</label>
            <textarea
              className="mt-1 w-full px-3 py-2 border rounded"
              value={form.description ?? ""}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div className="md:col-span-2 flex items-center gap-3">
            <button
              type="submit"
              className="bg-[#003366] hover:bg-[#002244] text-white px-4 py-2 rounded"
              disabled={saving}
            >
              {saving ? "Guardando..." : "Guardar producto"}
            </button>
            {saved && <span className="text-green-600 text-sm">Producto creado: {saved.name}</span>}
            {error && <span className="text-red-600 text-sm">{error}</span>}
          </div>
        </form>
      </div>
    </div>
  );
}