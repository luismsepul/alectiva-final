import { X, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { useCart } from "../contexts/CartContext";
import { checkout } from "../api/order";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, updateQuantity, removeFromCart, subtotal, discount, total, clearCart } = useCart();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const handler = () => setShowCheckoutForm(true);
    window.addEventListener("open-checkout-form", handler);
    // Si la IA ya solicitó checkout antes de montar el drawer
    if ((window as any).__checkoutRequested) {
      setShowCheckoutForm(true);
      (window as any).__checkoutRequested = false;
    }
    return () => window.removeEventListener("open-checkout-form", handler);
  }, []);

  // Prefill desde parámetros de URL/IA
  useEffect(() => {
    if (showCheckoutForm) {
      const prefill = (window as any).__checkoutPrefill || {};
      if (prefill.name) setName(prefill.name);
      if (prefill.email) setEmail(prefill.email);
      if (prefill.phone) setPhone(prefill.phone);
      if (prefill.city) setCity(prefill.city);
      if (prefill.address) setAddress(prefill.address);
      if (prefill.notes) setNotes(prefill.notes);
    }
  }, [showCheckoutForm]);
  const handleCheckout = async () => {
    setShowCheckoutForm(true);
  };

  const submitCheckout = async () => {
    setError(null);
    if (!name.trim() || !email.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      setError("Por favor completa todos los campos obligatorios.");
      return;
    }
    const payload = items.map((i) => ({ id: i.id, quantity: i.quantity }));
    try {
      await checkout(payload, { name, email, phone, address, city, notes });
      clearCart();
      setShowCheckoutForm(false);
      setShowSuccess(true);
    } catch (e) {
      setError("No se pudo procesar la compra. Intenta nuevamente.");
    }
  };

  // Pantalla de éxito de compra a pantalla completa
  if (showSuccess) {
    return (
      <div className="success-overlay">
        <div className="success-container">
          <div className="success-icon">✅</div>
          <h2 className="success-title">¡Compra finalizada con éxito!</h2>
          <p className="success-message">Tu pedido ha sido registrado correctamente. Pronto nos pondremos en contacto para confirmar el envío.</p>
          <button
            className="success-btn"
            onClick={() => {
              setShowSuccess(false);
              onClose();
            }}
          >
            Volver a la tienda
          </button>
        </div>
      </div>
    );
  }

  // Formulario de checkout a pantalla completa
  if (showCheckoutForm) {
    return (
      <div className="success-overlay">
        <div className="success-container checkout-container">
          <h2 className="success-title">Datos para generar tu compra</h2>
          <p className="success-message">Completa los campos y confirmaremos tu pedido.</p>
          {error && <p className="text-red-200 mb-2">{error}</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-black">
            <input className="p-2 rounded" placeholder="Nombre completo" value={name} onChange={(e) => setName(e.target.value)} />
            <input className="p-2 rounded" placeholder="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className="p-2 rounded" placeholder="Teléfono" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <input className="p-2 rounded" placeholder="Ciudad" value={city} onChange={(e) => setCity(e.target.value)} />
            <input className="p-2 rounded md:col-span-2" placeholder="Dirección completa" value={address} onChange={(e) => setAddress(e.target.value)} />
            <textarea className="p-2 rounded md:col-span-2" placeholder="Notas adicionales (opcional)" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>
          <div className="mt-4 flex gap-3 justify-center">
            <button className="success-btn" onClick={submitCheckout}>Generar compra</button>
            <button className="success-btn" onClick={() => setShowCheckoutForm(false)}>Cancelar</button>
          </div>
        </div>
      </div>
    );
  }

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2>Carrito</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="size-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>Tu carrito está vacío</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 pb-4 border-b">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="text-sm mb-1">{item.name}</h3>
                  {item.originalPrice && (
                    <p className="text-xs text-gray-500 line-through">
                      ${item.originalPrice.toLocaleString()}
                    </p>
                  )}
                  <p className="text-cyan-600 mb-2">
                    ${item.price.toLocaleString()}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 flex items-center justify-center border rounded hover:bg-gray-50 text-sm"
                    >
                      -
                    </button>
                    <span className="text-sm w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 flex items-center justify-center border rounded hover:bg-gray-50 text-sm"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-1 hover:bg-gray-100 rounded h-fit"
                >
                  <Trash2 className="size-4 text-gray-600" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t p-4 space-y-3">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Descuentos</span>
                <span>-${discount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Entrega</span>
                <span>Por calcular</span>
              </div>
              <div className="flex justify-between pt-2 border-t">
                <span>Total</span>
                <span className="text-cyan-600">${total.toLocaleString()}</span>
              </div>
            </div>
            <p className="text-xs text-gray-500">
              Tasas y fletes calculados en el carrito
            </p>
            <Button onClick={handleCheckout} className="w-full bg-[#003366] hover:bg-[#002244] text-white">
              Finalizar compra
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
