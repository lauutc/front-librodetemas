"use client"

import { useState } from "react"
import { LoginForm } from "@/components/login-form"
import { Dashboard } from "@/components/dashboard"

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [teacherName, setTeacherName] = useState("")

  const handleLogin = (dni: string, password: string) => {
    // For demo purposes, any DNI/password combination works
    setTeacherName(`Profesor ${dni}`)
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setTeacherName("")
  }

  return (
    <main className="min-h-screen bg-background">
      {!isLoggedIn ? (
        <LoginForm onLogin={handleLogin} />
      ) : (
        <Dashboard teacherName={teacherName} onLogout={handleLogout} />
      )}
    </main>
  )
}
