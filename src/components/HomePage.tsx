import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { ProductCard } from "./ProductCard";
import { products as localProducts } from "../data/products";
import { listProducts } from "../api/catalog";
import type { Category } from "../App";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HomePageProps {
  onCategoryChange: (category: Category) => void;
}

export function HomePage({ onCategoryChange }: HomePageProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [featuredProducts, setFeaturedProducts] = useState(localProducts.slice(0, 4));

  useEffect(() => {
    (async () => {
      const remote = await listProducts();
      if (remote.length > 0) {
        setFeaturedProducts(remote.slice(0, 4));
      }
    })();
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % 3);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + 3) % 3);
  };

  return (
    <div>
      {/* Hero Carousel */}
      <div className="relative bg-white">
        <div className="container mx-auto px-4">
          <div className="relative h-[400px] overflow-hidden">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1565058650109-849d383455ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmdXJuaXR1cmUlMjBsaXZpbmclMjByb29tfGVufDF8fHx8MTc2MzU4ODk3MXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Nuevo Combo Mérida"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
        >
          <ChevronLeft className="size-6 text-gray-800" />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
        >
          <ChevronRight className="size-6 text-gray-800" />
        </button>
      </div>

      {/* Store Description */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-center mb-4">Tienda de Muebles Online</h2>
        <p className="text-center text-gray-600 max-w-3xl mx-auto">
          Transforma tu hogar en un espacio de ensueño con Only Home, encuentra el mobiliario perfecto para cada rincón y con ambientes increíbles. 
          ¡Haz realidad tus sueños de decoración y descubre la magia de vivir muebles de calidad!
        </p>
      </div>

      {/* Featured Products */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-8">Últimas tendencias con los mejores descuentos</h2>
          
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            <button className="absolute -left-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors">
              <ChevronLeft className="size-5 text-gray-600" />
            </button>
            
            <button className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors">
              <ChevronRight className="size-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}