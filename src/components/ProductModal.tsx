import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ShoppingCart, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { useCart } from "../contexts/CartContext";
import type { Product } from "../data/products";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex flex-col md:flex-row gap-6 p-6">
          {/* Product Image */}
          <div className="flex-1">
            <div className="relative">
              <button
                onClick={onClose}
                className="absolute -top-2 -right-2 bg-cyan-500 text-white rounded-full p-2 hover:bg-cyan-600 transition-colors z-10"
              >
                <X className="size-5" />
              </button>
              
              <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                
                <button className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 hover:bg-white transition-colors">
                  <ChevronLeft className="size-5" />
                </button>
                
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 hover:bg-white transition-colors">
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="flex-1 space-y-4">
            <div>
              <h2 className="mb-2">{product.name}</h2>
              
              <div className="space-y-1">
                <p className="text-sm text-gray-600">
                  Referencia: <span className="text-gray-800">{product.reference || "SR-1144-300"}</span>
                </p>
                
                <div className="flex items-baseline gap-2">
                  <span className="text-cyan-600">Por ${product.price.toLocaleString()}</span>
                </div>
                
                {product.savingsAmount && (
                  <p className="text-sm text-green-600">
                    Ahorra ${product.savingsAmount.toLocaleString()}
                  </p>
                )}
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-cyan-600">Descripción del producto</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {product.description || "Mesa de centro circular con tapa de chapa de roble de veta natural, ensamblada por un borde perimetral de madera con hilos de roble ensamblados de manera artesanal. El acabado natural con poro abierto resulta en belleza intrínseca de la madera y resalta la textura natural de su superficie de la chapa y la textura de los listones. Esta combinación de materiales hace a este diseño elemento de interés decorativo."}
              </p>
            </div>

            {/* Quantity and Actions */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-50"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 text-center border rounded py-1"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-50"
                >
                  +
                </button>
                <button 
                  onClick={handleAddToCart}
                  className="ml-auto p-2 hover:bg-gray-100 rounded"
                >
                  <ShoppingCart className="size-5" />
                </button>
              </div>

              <Button 
                className="w-full bg-[#003366] hover:bg-[#002244] text-white"
                onClick={handleAddToCart}
              >
                Agregar al carrito
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}