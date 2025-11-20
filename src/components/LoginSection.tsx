import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Eye } from "lucide-react";
import { useState } from "react";
import type { LoginResponse } from "../api/auth";
import { login, register } from "../api/auth";

interface LoginSectionProps {
  onLogin: (auth: LoginResponse) => void;
}

export function LoginSection({ onLogin }: LoginSectionProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      if (mode === "register") {
        await register({ name: name.trim(), email: email.trim(), password: password.trim() });
        setSuccess("Cuenta creada correctamente. Ahora inicia sesión.");
        setMode("login");
        return;
      }
      const res = await login({ email: email.trim(), password: password.trim() });
      onLogin(res);
    } catch (err: any) {
      setError(err?.message || "Error de autenticación");
      setSuccess(null);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto">
        {/* Login / Registro */}
        <div className="bg-white p-8 rounded-lg shadow-sm border">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-center">{mode === "login" ? "Entrar con e-mail y contraseña" : "Crear cuenta nueva"}</h2>
            <button
              type="button"
              className="text-sm text-cyan-600 hover:underline"
              onClick={() => setMode(mode === "login" ? "register" : "login")}
            >
              {mode === "login" ? "¿No tienes cuenta? Regístrate" : "¿Ya tienes cuenta? Inicia sesión"}
            </button>
          </div>
          
          <form className="space-y-4" onSubmit={handleSubmit}>
            {mode === "register" && (
              <div>
                <Label htmlFor="name">Nombre</Label>
                <Input 
                  id="name"
                  type="text"
                  placeholder="Tu nombre"
                  className="mt-1"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}
            <div>
              <Label htmlFor="email">E-mail</Label>
              <Input 
                id="email"
                type="email"
                placeholder={mode === "login" ? "tuemail@dominio.com" : "tuemail@dominio.com"}
                className="mt-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="password">Contraseña</Label>
              <div className="relative mt-1">
                <Input 
                  id="password"
                  type="password"
                  placeholder="Ingresar su contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <Eye className="size-4" />
                </button>
              </div>
            </div>

            {mode === "login" && (
              <p className="text-sm text-right">
                <a href="#" className="text-cyan-600 hover:underline">
                  Olvidé mi contraseña
                </a>
              </p>
            )}

            <Button type="submit" className="w-full bg-[#003366] hover:bg-[#002244] text-white">
              {mode === "login" ? "Entrar" : "Crear cuenta"}
            </Button>

            {error && (
              <p className="text-center text-sm text-red-600 mt-2">{error}</p>
            )}
            {success && (
              <p className="text-center text-sm text-green-600 mt-2">{success}</p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
