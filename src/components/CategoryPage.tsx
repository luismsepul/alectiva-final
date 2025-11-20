import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { ProductModal } from "./ProductModal";
import { products as localProducts } from "../data/products";
import { listProducts } from "../api/catalog";
import type { Category } from "../App";
import type { Product } from "../data/products";

interface CategoryPageProps {
  category: Category;
}

export function CategoryPage({ category }: CategoryPageProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000000]);
  // Estados no utilizados removidos para evitar advertencias en editor
  const [catalog, setCatalog] = useState<Product[]>(localProducts);

  const categoryTitles: Record<Category, string> = {
    home: "Inicio",
    sala: "Muebles de Sala",
    comedores: "Comedores",
    dormitorios: "Dormitorio",
    estudio: "Estudio",
    decoracion: "Decoración",
    descuentos: "Descuentos"
  };

  useEffect(() => {
    (async () => {
      const remote = await listProducts();
      if (remote.length > 0) {
        setCatalog(remote);
      } else {
        setCatalog(localProducts);
      }
    })();
  }, []);

  const filteredProducts = catalog
    .filter((product) => product.category === category || category === "descuentos")
    .filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

  const categoryFilters: Record<string, string[]> = {
    dormitorios: ["Camas", "Mesas de Noche", "Cómodas"],
    sala: ["Sofás", "Sillones", "Mesas de Centro"],
    comedores: ["Mesas", "Sillas", "Buffets"],
    estudio: ["Escritorios", "Sillas de Oficina", "Estanterías"],
    decoracion: ["Cuadros", "Espejos", "Plantas"],
    descuentos: []
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className="w-64 flex-shrink-0">
          <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
            {/* Price Filter */}
            <div>
              <h3 className="mb-3">Filtrar por:</h3>
              <div className="space-y-2">
                <label className="block text-sm">Precio</label>
                <div className="flex gap-2 text-sm">
                  <input
                    type="number"
                    placeholder="$ 1.00.000"
                    className="w-full px-2 py-1 border rounded"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  />
                  <input
                    type="number"
                    placeholder="$ 12.000.000"
                    className="w-full px-2 py-1 border rounded"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  />
                </div>
              </div>
            </div>

            {/* Category Filter */}
            {categoryFilters[category]?.length > 0 && (
              <div>
                <h3 className="mb-3">Categoría</h3>
                <div className="space-y-2">
                  {categoryFilters[category].map((filter) => (
                    <label key={filter} className="flex items-center gap-2 text-sm">
                      <input type="checkbox" className="rounded" />
                      <span>{filter}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Brand Filter */}
            <div>
              <h3 className="mb-3">Marca</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="rounded" />
                  <span>Only Home</span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600">Inicio / {categoryTitles[category]}</p>
                <h1 className="text-cyan-600 mt-2">{categoryTitles[category]}</h1>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Ordenar por Relevancia</span>
                <button className="p-1">
                  <ChevronDown className="size-4" />
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-600">{filteredProducts.length} productos</p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
