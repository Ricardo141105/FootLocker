"use client"

import { useState } from "react"
import { StoreProvider, useStore } from "@/lib/store-context"
import { LoginForm } from "@/components/login-form"
import { MainStore } from "@/components/main-store"

function StoreContent() {
  const { isLoggedIn } = useStore()
  const [showLogin, setShowLogin] = useState(true)

  if (!isLoggedIn && showLogin) {
    return <LoginForm onSuccess={() => setShowLogin(false)} />
  }

  return <MainStore />
}

export default function Home() {
  return (
    <StoreProvider>
      <StoreContent />
    </StoreProvider>
  )
}
