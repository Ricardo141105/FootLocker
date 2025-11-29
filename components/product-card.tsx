"use client"

import { useState } from "react"
import type { Product } from "@/lib/store-context"
import { useStore } from "@/lib/store-context"
import { ShoppingCart, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<number | null>(null)
  const [added, setAdded] = useState(false)
  const { addToCart } = useStore()

  const handleAddToCart = () => {
    if (selectedSize) {
      addToCart(product, selectedSize)
      setAdded(true)
      setTimeout(() => setAdded(false), 2000)
    }
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors group">
      <div className="aspect-square bg-muted relative overflow-hidden">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
            {product.brand.toUpperCase()}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-1">{product.name}</h3>
        <p className="text-2xl font-bold text-primary mb-3">Bs {product.price.toLocaleString()}</p>

        <div className="mb-4">
          <p className="text-sm text-muted-foreground mb-2">Talla:</p>
          <div className="flex flex-wrap gap-1">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-3 py-1 text-sm rounded border transition-colors ${
                  selectedSize === size
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border hover:border-primary text-foreground"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <Button
          onClick={handleAddToCart}
          disabled={!selectedSize || added}
          className={`w-full ${added ? "bg-green-600 hover:bg-green-600" : "bg-primary hover:bg-primary/90"}`}
        >
          {added ? (
            <>
              <Check className="h-4 w-4 mr-2" />
              Añadido
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Añadir al Carrito
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
