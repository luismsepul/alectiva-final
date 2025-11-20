import { MapPin, Phone, Clock, Facebook, Instagram, Youtube } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      {/* Newsletter section */}
      <div className="bg-[#111] py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm">
                <strong>Suscríbete</strong> para recibir novedades y
              </p>
              <p className="text-sm">descuentos especiales todos los días.</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Input 
                placeholder="Tu correo electrónico"
                className="bg-white text-black border-0 md:w-64"
              />
              <Button className="bg-cyan-600 hover:bg-cyan-700 text-white px-6">
                Suscribirme
              </Button>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm">SÍGUENOS</span>
              <div className="flex gap-3">
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  <Facebook className="size-5" />
                </a>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  <Instagram className="size-5" />
                </a>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  <Youtube className="size-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo */}
          <div>
            <h2 className="text-2xl tracking-widest mb-4">ONLY<br/>HOME</h2>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4">CONTACTO</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <Phone className="size-4" />
                Consultas: 987 012 045/895
              </li>
              <li>Horario de atención:</li>
              <li className="flex items-center gap-2">
                <Clock className="size-4" />
                Lun-Sáb 9am-6pm
              </li>
              <li>ventas@onlyhomeperu.com.mx</li>
              <li>contacto@onlyhomeperu.com.mx</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4">LEGAL</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  T&C Cambios Apruebo Y Aguinaldo 2025
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  Términos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  Política comercial
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  Política de privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  Política de entregas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition-colors">
                  Manual de procesos
                </a>
              </li>
            </ul>
          </div>

          {/* Store locations */}
          <div>
            <h3 className="mb-4">UBICA TU TIENDA</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <MapPin className="size-4" />
                Arequipa
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4" />
                Tacna
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4" />
                Chiclayo
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4" />
                Ica
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4" />
                Consulta todas nuestras ubicaciones
              </li>
            </ul>
          </div>
        </div>

        {/* Payment methods and copyright */}
        <div className="mt-12 pt-6 border-t border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Medios de pago:</span>
              <div className="flex gap-2">
                <div className="bg-white rounded px-2 py-1 text-xs text-black">Visa</div>
                <div className="bg-white rounded px-2 py-1 text-xs text-black">Mastercard</div>
                <div className="bg-white rounded px-2 py-1 text-xs text-black">AmEx</div>
              </div>
            </div>
            <p className="text-xs text-gray-400">
              Desarrollado con 💜 T.I TA_MEDIA
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
