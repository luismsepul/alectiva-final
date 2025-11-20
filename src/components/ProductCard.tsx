import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useCart } from "../contexts/CartContext";
import type { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden group cursor-pointer" onClick={onClick}>
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        {product.discount && (
          <Badge className="absolute top-2 left-2 bg-cyan-500 text-white z-10">
            {product.discount}% OFF
          </Badge>
        )}
        <button className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:bg-gray-50 transition-colors z-10">
          <Heart className="size-4 text-gray-600" />
        </button>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1565058650109-849d383455ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";
          }}
        />
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-sm mb-2 line-clamp-2 min-h-[2.5rem]">{product.name}</h3>
        
        <div className="mb-3">
          {product.originalPrice && (
            <p className="text-xs text-gray-500 line-through">
              Antes ${product.originalPrice.toLocaleString()}
            </p>
          )}
          <p className="text-cyan-600">
            Por ${product.price.toLocaleString()}
          </p>
          {product.savingsAmount && (
            <p className="text-xs text-green-600">
              Ahora ${product.savingsAmount.toLocaleString()}
            </p>
          )}
        </div>

        <Button 
          className="w-full bg-[#003366] hover:bg-[#002244] text-white"
          onClick={handleAddToCart}
        >
          Agregar al carro
        </Button>
      </div>
    </div>
  );
}