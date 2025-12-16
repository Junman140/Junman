"use client"

import { useEffect, useState } from "react"

type ThemeMode = "light-blue" | "light-purple" | "light-orange" | "dark-blue" | "dark-purple" | "dark-orange"

const THEMES: ThemeMode[] = ["light-blue", "dark-blue", "light-purple", "dark-purple", "light-orange", "dark-orange"]

const THEME_ICONS: Record<ThemeMode, string> = {
  "light-blue": "🔵",
  "light-purple": "🟣",
  "light-orange": "🟠",
  "dark-blue": "🌙",
  "dark-purple": "🪻",
  "dark-orange": "🔥",
}

const getNextTheme = (currentTheme: ThemeMode): ThemeMode => {
  const themeMap: Record<ThemeMode, ThemeMode> = {
    "light-blue": "dark-blue",
    "dark-blue": "light-purple",
    "light-purple": "dark-purple",
    "dark-purple": "light-orange",
    "light-orange": "dark-orange",
    "dark-orange": "light-blue",
  }
  return themeMap[currentTheme]
}

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const [currentTheme, setCurrentTheme] = useState<ThemeMode>("light-blue")

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem("theme") as ThemeMode | null
    const themeToApply = savedTheme && THEMES.includes(savedTheme) ? savedTheme : "light-blue"
    setCurrentTheme(themeToApply)
    document.documentElement.className = themeToApply
  }, [])

  const handleThemeChange = () => {
    const nextTheme = getNextTheme(currentTheme)
    setCurrentTheme(nextTheme)
    document.documentElement.className = nextTheme
    localStorage.setItem("theme", nextTheme)
  }

  if (!mounted) return null

  return (
    <button
      onClick={handleThemeChange}
      className="relative w-10 h-10 rounded-lg bg-card border border-border hover:bg-accent/10 transition-colors overflow-hidden"
      aria-label="Toggle theme"
      title={`Current: ${currentTheme}`}
    >
      <div className="w-full h-full flex items-center justify-center text-lg">
        {THEME_ICONS[currentTheme]}
      </div>
    </button>
  )
}
