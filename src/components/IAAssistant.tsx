import { useState, useEffect, useRef } from "react";
import { Mic, Volume2, Send, Bot, User } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { products } from "../data/products";
import { chatWithAssistant } from "../api/assistant";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ia";
  timestamp: Date;
  products?: typeof products;
}

export function IAAssistant() {
  const [isListening, setIsListening] = useState(false);
  const [audioLevel, setAudioLevel] = useState(70);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "¡Hola! Soy tu asistente virtual de Only Home. Estoy aquí para ayudarte a encontrar los muebles perfectos para tu hogar. ¿En qué puedo ayudarte hoy?",
      sender: "ia",
      timestamp: new Date()
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getIAResponse = (userMessage: string): Message => {
    const msg = userMessage.toLowerCase();
    
    // Respuestas sobre productos específicos
    if (msg.includes("sala") || msg.includes("sofa") || msg.includes("sillón")) {
      const salaProducts = products.filter(p => p.category === "sala");
      return {
        id: Date.now().toString(),
        text: `¡Excelente elección! Tenemos ${salaProducts.length} productos para sala. Te recomiendo especialmente nuestros sofás modulares y sillones reclinables con descuentos de hasta 21%. ¿Te gustaría ver algún estilo en particular? Tenemos opciones modernas, clásicas y minimalistas.`,
        sender: "ia",
        timestamp: new Date(),
        products: salaProducts.slice(0, 3)
      };
    }
    
    if (msg.includes("dormitorio") || msg.includes("cama")) {
      const dormitorioProducts = products.filter(p => p.category === "dormitorios");
      return {
        id: Date.now().toString(),
        text: `Perfecto para descansar bien. Contamos con ${dormitorioProducts.length} productos para dormitorio. Nuestras camas dobles en roble están en promoción con 17% de descuento. También tenemos cómodas y mesas de noche que combinan perfectamente.`,
        sender: "ia",
        timestamp: new Date(),
        products: dormitorioProducts.slice(0, 3)
      };
    }
    
    if (msg.includes("comedor") || msg.includes("mesa")) {
      const comedorProducts = products.filter(p => p.category === "comedores");
      return {
        id: Date.now().toString(),
        text: `¡Los comedores son el corazón del hogar! Tenemos ${comedorProducts.length} opciones increíbles. Te recomiendo nuestra Mesa Oslo para 6 puestos con 18% de descuento, incluye un diseño escandinavo muy elegante.`,
        sender: "ia",
        timestamp: new Date(),
        products: comedorProducts.slice(0, 2)
      };
    }
    
    if (msg.includes("estudio") || msg.includes("oficina") || msg.includes("escritorio")) {
      const estudioProducts = products.filter(p => p.category === "estudio");
      return {
        id: Date.now().toString(),
        text: `¡El home office es muy importante! Tenemos ${estudioProducts.length} productos para estudio con diseños ergonómicos. El Escritorio Modular Home Office tiene 19% OFF y la Silla Ejecutiva Ergonómica garantiza comodidad todo el día.`,
        sender: "ia",
        timestamp: new Date(),
        products: estudioProducts.slice(0, 2)
      };
    }
    
    if (msg.includes("decoración") || msg.includes("decorar")) {
      const decoracionProducts = products.filter(p => p.category === "decoracion");
      return {
        id: Date.now().toString(),
        text: `¡La decoración hace la diferencia! Tenemos sets decorativos con hasta 34% de descuento. Plantas, macetas, cuadros y espejos para darle vida a tu hogar.`,
        sender: "ia",
        timestamp: new Date(),
        products: decoracionProducts.slice(0, 2)
      };
    }
    
    if (msg.includes("descuento") || msg.includes("oferta") || msg.includes("promoción")) {
      const discountProducts = products
        .filter(p => p.discount && p.discount >= 20)
        .sort((a, b) => (b.discount || 0) - (a.discount || 0));
      return {
        id: Date.now().toString(),
        text: `¡Tenemos ofertas increíbles! Los productos con mayores descuentos son: Set de Decoración (34% OFF), Cómoda Nórdica (25% OFF) y Mesa Centro Sion (21% OFF). ¡Aprovecha estos precios!`,
        sender: "ia",
        timestamp: new Date(),
        products: discountProducts.slice(0, 3)
      };
    }
    
    if (msg.includes("precio") || msg.includes("cuánto") || msg.includes("cuesta")) {
      return {
        id: Date.now().toString(),
        text: `Nuestros precios varían según el producto. Tenemos opciones desde $299.000 hasta $3.299.000. ¿Qué tipo de mueble buscas? Puedo mostrarte opciones según tu presupuesto.`,
        sender: "ia",
        timestamp: new Date()
      };
    }
    
    if (msg.includes("hola") || msg.includes("buenos") || msg.includes("saludos")) {
      return {
        id: Date.now().toString(),
        text: `¡Hola! 👋 Es un placer atenderte. Estoy aquí para ayudarte a encontrar los muebles perfectos. ¿Buscas algo específico o quieres que te muestre nuestras ofertas destacadas?`,
        sender: "ia",
        timestamp: new Date()
      };
    }
    
    if (msg.includes("gracias")) {
      return {
        id: Date.now().toString(),
        text: `¡De nada! Estoy aquí para ayudarte siempre que lo necesites. ¿Hay algo más en lo que pueda asistirte?`,
        sender: "ia",
        timestamp: new Date()
      };
    }
    
    if (msg.includes("entrega") || msg.includes("envío")) {
      return {
        id: Date.now().toString(),
        text: `Realizamos entregas a toda la ciudad. El tiempo de entrega varía entre 5 y 15 días hábiles dependiendo del producto y tu ubicación. El costo de envío se calcula en el checkout según tu dirección.`,
        sender: "ia",
        timestamp: new Date()
      };
    }
    
    if (msg.includes("pago") || msg.includes("forma de pago")) {
      return {
        id: Date.now().toString(),
        text: `Aceptamos Visa, Mastercard y American Express. También puedes pagar en cuotas sin intereses hasta 12 meses en productos seleccionados. ¿Te gustaría ver los productos disponibles para financiamiento?`,
        sender: "ia",
        timestamp: new Date()
      };
    }
    
    // Respuesta por defecto
    return {
      id: Date.now().toString(),
      text: `Entiendo tu consulta. Te puedo ayudar con: muebles de sala, comedores, dormitorios, estudio, decoración, descuentos, precios, entregas y formas de pago. ¿Sobre qué te gustaría saber más?`,
      sender: "ia",
      timestamp: new Date()
    };
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Simular que está escuchando
      setTimeout(() => {
        const voiceMessage = "Muéstrame muebles para sala";
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          text: voiceMessage,
          sender: "user",
          timestamp: new Date()
        }]);
        setTimeout(() => {
          setMessages(prev => [...prev, getIAResponse(voiceMessage)]);
          setIsListening(false);
        }, 1500);
      }, 2000);
    }
  };

  const handleSend = async () => {
    if (message.trim()) {
      // Add user message
      const userMessage: Message = {
        id: Date.now().toString(),
        text: message,
        sender: "user",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, userMessage]);
      setMessage("");
      // Detectar intención de compra y abrir formulario directamente
      const lower = userMessage.text.toLowerCase();
      if (
        lower.includes("comprar") ||
        lower.includes("compra") ||
        lower.includes("adquirir") ||
        lower.includes("finalizar")
      ) {
        (window as any).__checkoutRequested = true;
        window.dispatchEvent(new CustomEvent("open-checkout-form"));
        const iaResponse: Message = {
          id: Date.now().toString(),
          text: "Entiendo tu solicitud. Abrí el formulario para generar tu compra. Completa tus datos para continuar.",
          sender: "ia",
          timestamp: new Date()
        };
        setMessages(prev => [...prev, iaResponse]);
        return;
      }
      try {
        const responseText = await chatWithAssistant(userMessage.text);
        const iaResponse: Message = {
          id: Date.now().toString(),
          text: responseText,
          sender: "ia",
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, iaResponse]);
      } catch {
        const iaResponse = getIAResponse(userMessage.text);
        setMessages(prev => [...prev, iaResponse]);
      }
    }
  };

  const handleQuickAction = (action: string) => {
    setMessage(action);
    handleSend();
  };

  return (
    <div className="min-h-[calc(100vh-400px)] flex items-center justify-center">
      <div className="max-w-4xl w-full mx-auto px-4 py-12">
        <h1 className="text-center mb-8">ServicioAgente - Consulta con IA</h1>

        {/* Chat Messages */}
        <div className="bg-white rounded-lg shadow-sm border mb-6 h-[500px] overflow-y-auto p-6">
          <div className="space-y-4">
            {messages.map((msg) => (
              <div key={msg.id}>
                <div
                  className={`flex gap-3 ${
                    msg.sender === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.sender === "ia"
                        ? "bg-[#003366]"
                        : "bg-cyan-600"
                    }`}
                  >
                    {msg.sender === "ia" ? (
                      <Bot className="size-5 text-white" />
                    ) : (
                      <User className="size-5 text-white" />
                    )}
                  </div>
                  <div
                    className={`flex-1 max-w-[80%] ${
                      msg.sender === "user" ? "items-end" : ""
                    }`}
                  >
                    <div
                      className={`p-3 rounded-lg ${
                        msg.sender === "ia"
                          ? "bg-gray-100 text-gray-800"
                          : "bg-cyan-600 text-white"
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 px-1">
                      {msg.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </p>
                  </div>
                </div>
                
                {/* Show products if included */}
                {msg.products && msg.products.length > 0 && (
                  <div className="ml-11 mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
                    {msg.products.map((product) => (
                      <div
                        key={product.id}
                        className="border rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-32 object-cover rounded mb-2"
                        />
                        <h4 className="text-xs mb-1 line-clamp-2">
                          {product.name}
                        </h4>
                        <p className="text-cyan-600 text-sm">
                          ${product.price.toLocaleString()}
                        </p>
                        {product.discount && (
                          <span className="text-xs text-green-600">
                            {product.discount}% OFF
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Voice Assistant Circle */}
        <div className="flex flex-col items-center mb-6">
          <button
            onClick={toggleListening}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all mb-4 ${
              isListening
                ? "bg-cyan-600 shadow-lg shadow-cyan-600/50 animate-pulse"
                : "bg-[#003366]"
            }`}
          >
            <Mic className="size-8 text-white" />
          </button>

          {/* Audio Level Indicator */}
          {isListening && (
            <div className="w-64 mb-3">
              <div className="flex items-center gap-2 mb-1">
                <Volume2 className="size-4 text-gray-600" />
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-cyan-600 transition-all"
                    style={{ width: `${audioLevel}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600">{audioLevel}%</span>
              </div>
              <p className="text-center text-sm text-gray-600">Escuchando...</p>
            </div>
          )}
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          <Button
            variant="outline"
            className="border-gray-300 hover:bg-gray-50"
            onClick={() => handleQuickAction("Muéstrame productos con descuento")}
          >
            Ver descuentos
          </Button>
          <Button
            variant="outline"
            className="border-gray-300 hover:bg-gray-50"
            onClick={() => handleQuickAction("Necesito muebles para sala")}
          >
            Muebles de sala
          </Button>
          <Button
            variant="outline"
            className="border-gray-300 hover:bg-gray-50"
            onClick={() => handleQuickAction("¿Cuáles son las formas de pago?")}
          >
            Formas de pago
          </Button>
        </div>

        {/* Text Input */}
        <div className="relative">
          <Input
            placeholder="Escribe tu pregunta o genera tu compra...."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            className="pr-12"
          />
          <button
            onClick={handleSend}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-100 rounded"
          >
            <Send className="size-5 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
}