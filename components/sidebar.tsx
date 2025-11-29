"use client"

import { brands } from "@/lib/products"

interface SidebarProps {
  selectedBrand: string | null
  onBrandClick: (brand: string | null) => void
}

export function Sidebar({ selectedBrand, onBrandClick }: SidebarProps) {
  return (
    <aside className="hidden md:block w-64 bg-card border-r border-border min-h-[calc(100vh-64px)] p-4">
      <h2 className="text-lg font-semibold mb-4 text-foreground">Marcas</h2>
      <nav className="space-y-2">
        <button
          onClick={() => onBrandClick(null)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            selectedBrand === null ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"
          }`}
        >
          <span className="font-medium">Todos los Productos</span>
        </button>
        {brands.map((brand) => (
          <button
            key={brand.id}
            onClick={() => onBrandClick(brand.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              selectedBrand === brand.id ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"
            }`}
          >
            <img src={brand.logo || "/placeholder.svg"} alt={brand.name} className="w-6 h-6 object-contain" />
            <span className="font-medium">{brand.name}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}
