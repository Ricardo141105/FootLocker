"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface HeroSectionProps {
  onBrandClick: (brand: string) => void
}

export function HeroSection({ onBrandClick }: HeroSectionProps) {
  return (
    <section className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-primary font-semibold text-sm tracking-wider">NUEVA COLECCIÓN 2025</span>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mt-2 mb-4 text-balance">
              Las Mejores Zapatillas de Bolivia
            </h1>
            <p className="text-muted-foreground text-lg mb-6">
              Descubre las últimas tendencias en Nike, Adidas, Jordan y más. Calidad premium, estilo único.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => onBrandClick("jordan")} className="bg-primary hover:bg-primary/90">
                Ver Jordan
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
              <Button onClick={() => onBrandClick("nike")} variant="outline" className="border-border hover:bg-muted">
                Ver Nike
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-lg overflow-hidden bg-muted">
              <img
                src="/placeholder.svg?height=500&width=500"
                alt="Colección de zapatillas premium"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground px-6 py-3 rounded-lg">
              <span className="text-2xl font-bold">Bs 850 - 1500</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
