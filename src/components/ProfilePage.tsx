import { useState } from "react";
import { User, MapPin, Package, CreditCard, Shield, Heart, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState("perfil");

  const menuItems = [
    { id: "perfil", label: "Perfil", icon: User },
    { id: "direcciones", label: "Direcciones", icon: MapPin },
    { id: "pedidos", label: "Pedidos", icon: Package },
    { id: "tarjetas", label: "Tarjetas de crédito", icon: CreditCard },
    { id: "autenticacion", label: "Autenticación", icon: Shield },
    { id: "favoritos", label: "Favoritos", icon: Heart },
    { id: "salir", label: "Salir", icon: LogOut },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="w-64 flex-shrink-0">
          <div className="bg-white rounded-lg shadow-sm border p-4">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b">
              <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="size-6 text-gray-600" />
              </div>
              <span className="text-sm">¡Hola!</span>
            </div>
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded transition-colors ${
                      activeTab === item.id
                        ? "bg-gray-100 text-cyan-600"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="size-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {activeTab === "perfil" && (
            <div className="bg-white rounded-lg shadow-sm border p-8">
              <h2 className="mb-6">Perfil</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="nombre">Nombre</Label>
                      <Input id="nombre" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="apellido">Apellido</Label>
                      <Input id="apellido" className="mt-1" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      defaultValue="valencia.laura.1895@team.edu.co"
                      className="mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cedula">Cédula de ciudadanía</Label>
                      <Input id="cedula" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="genero">Género</Label>
                      <Input id="genero" className="mt-1" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fecha">Fecha de nacimiento</Label>
                      <Input id="fecha" type="date" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="telefono">Teléfono</Label>
                      <Input id="telefono" type="tel" className="mt-1" />
                    </div>
                  </div>

                  <Button className="bg-[#003366] hover:bg-[#002244] text-white">
                    EDITAR
                  </Button>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="mb-3">Boletín informativo</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    ¿Quieres recibir boletines informativos promocionales?
                  </p>
                  <label className="flex items-center gap-2 text-sm">
                    <Checkbox />
                    <span>Quiero recibir el boletín informativo con promociones.</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === "pedidos" && (
            <div className="bg-white rounded-lg shadow-sm border p-8">
              <h2 className="mb-6">Mis Pedidos</h2>
              <p className="text-gray-500 text-center py-12">
                No tienes pedidos aún
              </p>
            </div>
          )}

          {activeTab === "favoritos" && (
            <div className="bg-white rounded-lg shadow-sm border p-8">
              <h2 className="mb-6">Mis Favoritos</h2>
              <p className="text-gray-500 text-center py-12">
                No tienes productos favoritos
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
