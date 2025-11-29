"use client"

import type React from "react"

import { useState } from "react"
import { useStore } from "@/lib/store-context"
import { Eye, EyeOff, Mail, Lock, ArrowLeft, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type LoginView = "login" | "forgot-password" | "otp"

interface LoginFormProps {
  onSuccess: () => void
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [view, setView] = useState<LoginView>("login")
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [otpSent, setOtpSent] = useState(false)
  const [error, setError] = useState("")
  const { setIsLoggedIn, setUser } = useStore()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password) {
      setIsLoggedIn(true)
      setUser({ email })
      onSuccess()
    } else {
      setError("Por favor ingresa tu correo y contraseña")
    }
  }

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp]
      newOtp[index] = value
      setOtp(newOtp)
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`)
        nextInput?.focus()
      }
    }
  }

  const handleSendOtp = () => {
    if (email) {
      setOtpSent(true)
      setError("")
    } else {
      setError("Por favor ingresa tu correo electrónico")
    }
  }

  const handleVerifyOtp = () => {
    const otpValue = otp.join("")
    if (otpValue.length === 6) {
      setIsLoggedIn(true)
      setUser({ email })
      onSuccess()
    } else {
      setError("Código OTP incompleto")
    }
  }

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      alert(`Se ha enviado un enlace de recuperación a ${email}`)
      setView("login")
    } else {
      setError("Por favor ingresa tu correo electrónico")
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">FOOTLOCKER</h1>
          <p className="text-muted-foreground">Bolivia</p>
        </div>

        <div className="bg-card rounded-lg border border-border p-8">
          {view === "login" && (
            <>
              <h2 className="text-2xl font-semibold mb-6 text-center">Iniciar Sesión</h2>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Correo Electrónico</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="tu@correo.com"
                      className="pl-10 bg-muted border-border"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Contraseña</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="pl-10 pr-10 bg-muted border-border"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                {error && <p className="text-sm text-red-500">{error}</p>}
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                  Iniciar Sesión
                </Button>
              </form>
              <div className="mt-4 space-y-2">
                <button
                  onClick={() => {
                    setView("forgot-password")
                    setError("")
                  }}
                  className="w-full text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  ¿Olvidaste tu contraseña?
                </button>
                <button
                  onClick={() => {
                    setView("otp")
                    setError("")
                    setOtpSent(false)
                  }}
                  className="w-full text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Iniciar con código OTP
                </button>
              </div>
            </>
          )}

          {view === "forgot-password" && (
            <>
              <button
                onClick={() => {
                  setView("login")
                  setError("")
                }}
                className="flex items-center text-muted-foreground hover:text-foreground mb-4"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver
              </button>
              <h2 className="text-2xl font-semibold mb-2">Recuperar Contraseña</h2>
              <p className="text-muted-foreground mb-6 text-sm">
                Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.
              </p>
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reset-email">Correo Electrónico</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="reset-email"
                      type="email"
                      placeholder="tu@correo.com"
                      className="pl-10 bg-muted border-border"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                {error && <p className="text-sm text-red-500">{error}</p>}
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                  Enviar Enlace de Recuperación
                </Button>
              </form>
            </>
          )}

          {view === "otp" && (
            <>
              <button
                onClick={() => {
                  setView("login")
                  setError("")
                  setOtpSent(false)
                }}
                className="flex items-center text-muted-foreground hover:text-foreground mb-4"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver
              </button>
              <h2 className="text-2xl font-semibold mb-2">Iniciar con OTP</h2>
              <p className="text-muted-foreground mb-6 text-sm">
                {otpSent
                  ? `Ingresa el código de 6 dígitos enviado a ${email}`
                  : "Ingresa tu correo para recibir un código de verificación"}
              </p>

              {!otpSent ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="otp-email">Correo Electrónico</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="otp-email"
                        type="email"
                        placeholder="tu@correo.com"
                        className="pl-10 bg-muted border-border"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  {error && <p className="text-sm text-red-500">{error}</p>}
                  <Button onClick={handleSendOtp} className="w-full bg-primary hover:bg-primary/90">
                    <Smartphone className="h-4 w-4 mr-2" />
                    Enviar Código OTP
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-center gap-2">
                    {otp.map((digit, index) => (
                      <Input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        className="w-12 h-12 text-center text-lg font-semibold bg-muted border-border"
                      />
                    ))}
                  </div>
                  {error && <p className="text-sm text-red-500 text-center">{error}</p>}
                  <Button onClick={handleVerifyOtp} className="w-full bg-primary hover:bg-primary/90">
                    Verificar Código
                  </Button>
                  <button
                    onClick={() => alert("Código reenviado")}
                    className="w-full text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Reenviar código
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
