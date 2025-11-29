"use client"

import { useState } from "react"
import { X, CreditCard, Check, ArrowLeft } from "lucide-react"
import { useStore } from "@/lib/store-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
}

type CheckoutStep = "details" | "payment" | "success"

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { cart, clearCart } = useStore()
  const [step, setStep] = useState<CheckoutStep>("details")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "Bolivia",
    city: "",
  })
  const [cardData, setCardData] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const validateDetails = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name) newErrors.name = "Nombre requerido"
    if (!formData.email) newErrors.email = "Correo requerido"
    if (!formData.phone) newErrors.phone = "Teléfono requerido"
    if (!formData.city) newErrors.city = "Ciudad requerida"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePayment = () => {
    const newErrors: Record<string, string> = {}
    if (!cardData.number || cardData.number.replace(/\s/g, "").length < 16)
      newErrors.cardNumber = "Número de tarjeta inválido"
    if (!cardData.name) newErrors.cardName = "Nombre requerido"
    if (!cardData.expiry) newErrors.expiry = "Fecha requerida"
    if (!cardData.cvv || cardData.cvv.length < 3) newErrors.cvv = "CVV inválido"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleContinue = () => {
    if (validateDetails()) {
      setStep("payment")
      setErrors({})
    }
  }

  const handlePayment = () => {
    if (validatePayment()) {
      setStep("success")
      setTimeout(() => {
        clearCart()
        onClose()
        setStep("details")
        setFormData({ name: "", email: "", phone: "", country: "Bolivia", city: "" })
        setCardData({ number: "", name: "", expiry: "", cvv: "" })
      }, 3000)
    }
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    return parts.length ? parts.join(" ") : value
  }

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-50" onClick={onClose} />
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-card border border-border rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              {step === "payment" && (
                <button onClick={() => setStep("details")} className="p-1 hover:bg-muted rounded">
                  <ArrowLeft className="h-5 w-5" />
                </button>
              )}
              <h2 className="text-xl font-semibold text-foreground">
                {step === "details" && "Datos de Envío"}
                {step === "payment" && "Pago con Tarjeta"}
                {step === "success" && "¡Compra Exitosa!"}
              </h2>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-muted rounded-full">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-4">
            {step === "details" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre Completo</Label>
                  <Input
                    id="name"
                    placeholder="Tu nombre completo"
                    className="bg-muted border-border"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="checkout-email">Correo Electrónico</Label>
                  <Input
                    id="checkout-email"
                    type="email"
                    placeholder="tu@correo.com"
                    className="bg-muted border-border"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Número de Celular</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+591 7XXXXXXX"
                    className="bg-muted border-border"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                  {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="country">País</Label>
                    <Input
                      id="country"
                      className="bg-muted border-border"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">Ciudad</Label>
                    <Input
                      id="city"
                      placeholder="Tu ciudad"
                      className="bg-muted border-border"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                    {errors.city && <p className="text-sm text-red-500">{errors.city}</p>}
                  </div>
                </div>

                <div className="bg-muted rounded-lg p-4 mt-4">
                  <h3 className="font-semibold mb-2 text-foreground">Resumen del Pedido</h3>
                  <div className="text-sm space-y-1 text-muted-foreground">
                    <p>{cart.length} producto(s)</p>
                    <p className="text-lg font-bold text-primary">Total: Bs {total.toLocaleString()}</p>
                  </div>
                </div>

                <Button onClick={handleContinue} className="w-full bg-primary hover:bg-primary/90">
                  Continuar con el Pago
                </Button>
              </div>
            )}

            {step === "payment" && (
              <div className="space-y-4">
                <div className="bg-muted rounded-lg p-4 flex items-center gap-3">
                  <div className="bg-blue-600 text-white px-3 py-1 rounded text-sm font-bold">VISA</div>
                  <span className="text-muted-foreground">Pago seguro con tarjeta</span>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="card-number">Número de Tarjeta</Label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="card-number"
                      placeholder="1234 5678 9012 3456"
                      className="pl-10 bg-muted border-border"
                      value={cardData.number}
                      onChange={(e) => setCardData({ ...cardData, number: formatCardNumber(e.target.value) })}
                      maxLength={19}
                    />
                  </div>
                  {errors.cardNumber && <p className="text-sm text-red-500">{errors.cardNumber}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="card-name">Nombre en la Tarjeta</Label>
                  <Input
                    id="card-name"
                    placeholder="NOMBRE APELLIDO"
                    className="bg-muted border-border uppercase"
                    value={cardData.name}
                    onChange={(e) => setCardData({ ...cardData, name: e.target.value.toUpperCase() })}
                  />
                  {errors.cardName && <p className="text-sm text-red-500">{errors.cardName}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Fecha de Expiración</Label>
                    <Input
                      id="expiry"
                      placeholder="MM/AA"
                      className="bg-muted border-border"
                      value={cardData.expiry}
                      onChange={(e) => {
                        let value = e.target.value.replace(/\D/g, "")
                        if (value.length >= 2) {
                          value = value.slice(0, 2) + "/" + value.slice(2, 4)
                        }
                        setCardData({ ...cardData, expiry: value })
                      }}
                      maxLength={5}
                    />
                    {errors.expiry && <p className="text-sm text-red-500">{errors.expiry}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      className="bg-muted border-border"
                      value={cardData.cvv}
                      onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.replace(/\D/g, "") })}
                      maxLength={4}
                    />
                    {errors.cvv && <p className="text-sm text-red-500">{errors.cvv}</p>}
                  </div>
                </div>

                <div className="bg-muted rounded-lg p-4">
                  <div className="flex justify-between text-lg font-semibold text-foreground">
                    <span>Total a Pagar:</span>
                    <span className="text-primary">Bs {total.toLocaleString()}</span>
                  </div>
                </div>

                <Button onClick={handlePayment} className="w-full bg-primary hover:bg-primary/90">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Pagar Bs {total.toLocaleString()}
                </Button>
              </div>
            )}

            {step === "success" && (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">¡Gracias por tu compra!</h3>
                <p className="text-muted-foreground mb-4">
                  Tu pedido ha sido procesado exitosamente. Recibirás un correo con los detalles.
                </p>
                <p className="text-sm text-muted-foreground">
                  Número de orden: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
