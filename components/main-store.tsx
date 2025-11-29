"use client"

import { useState } from "react"
import { Header } from "./header"
import { Sidebar } from "./sidebar"
import { ProductGrid } from "./product-grid"
import { HeroSection } from "./hero-section"
import { FeaturedProducts } from "./featured-products"
import { CartDrawer } from "./cart-drawer"
import { CheckoutModal } from "./checkout-modal"

export function MainStore() {
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const handleBrandClick = (brand: string | null) => {
    setSelectedBrand(brand)
  }

  const handleCheckout = () => {
    setCartOpen(false)
    setCheckoutOpen(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onCartClick={() => setCartOpen(true)} onBrandClick={handleBrandClick} selectedBrand={selectedBrand} />

      {selectedBrand === null ? (
        <>
          <HeroSection onBrandClick={handleBrandClick} />
          <FeaturedProducts />
        </>
      ) : (
        <div className="flex">
          <Sidebar selectedBrand={selectedBrand} onBrandClick={handleBrandClick} />
          <ProductGrid selectedBrand={selectedBrand} />
        </div>
      )}

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} onCheckout={handleCheckout} />

      <CheckoutModal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </div>
  )
}
