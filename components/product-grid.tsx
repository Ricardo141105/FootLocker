"use client"

import { ProductCard } from "./product-card"
import { products, getProductsByBrand, brands } from "@/lib/products"

interface ProductGridProps {
  selectedBrand: string | null
}

export function ProductGrid({ selectedBrand }: ProductGridProps) {
  const displayProducts = selectedBrand ? getProductsByBrand(selectedBrand) : products

  const brandName = selectedBrand ? brands.find((b) => b.id === selectedBrand)?.name : "Todos los Productos"

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">{brandName}</h1>
        <p className="text-muted-foreground mt-1">{displayProducts.length} productos disponibles</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {displayProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
