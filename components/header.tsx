"use client"

import { ShoppingCart, User, Menu, X, LogOut } from "lucide-react"
import { useStore } from "@/lib/store-context"
import { useState } from "react"
import { brands } from "@/lib/products"

interface HeaderProps {
  onCartClick: () => void
  onBrandClick: (brand: string | null) => void
  selectedBrand: string | null
}

export function Header({ onCartClick, onBrandClick, selectedBrand }: HeaderProps) {
  const { cart, isLoggedIn, setIsLoggedIn, setUser, user } = useStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUser(null)
  }

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => onBrandClick(null)}
            className="text-2xl font-bold text-primary hover:opacity-80 transition-opacity"
          >
            FOOTLOCKER
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {brands.map((brand) => (
              <button
                key={brand.id}
                onClick={() => onBrandClick(brand.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedBrand === brand.id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                }`}
              >
                {brand.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button onClick={onCartClick} className="relative p-2 hover:bg-muted rounded-full transition-colors">
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {isLoggedIn && (
              <div className="hidden md:flex items-center gap-2">
                <User className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{user?.email}</span>
                <button
                  onClick={handleLogout}
                  className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-foreground"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-muted rounded-full transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-2">
              {brands.map((brand) => (
                <button
                  key={brand.id}
                  onClick={() => {
                    onBrandClick(brand.id)
                    setMobileMenuOpen(false)
                  }}
                  className={`px-4 py-3 rounded-md text-left font-medium transition-colors ${
                    selectedBrand === brand.id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                  }`}
                >
                  {brand.name}
                </button>
              ))}
              {isLoggedIn && (
                <button
                  onClick={() => {
                    handleLogout()
                    setMobileMenuOpen(false)
                  }}
                  className="px-4 py-3 rounded-md text-left font-medium text-red-500 hover:bg-muted transition-colors"
                >
                  Cerrar Sesión
                </button>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
