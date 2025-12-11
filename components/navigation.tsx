"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import Image from "next/image"

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "Solutions", href: "#solutions" },
    { label: "Benefits", href: "#benefits" },
    { label: "Clients", href: "#partners" },
    { label: "Project Types", href: "#projects" },
    { label: "Sensors", href: "#support" },
    { label: "Contact", href: "#contact" },
  ]

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      const offset = 80 // Height of fixed navbar
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-primary/30 shadow-lg shadow-primary/20"
          : "bg-gradient-to-b from-background/40 to-transparent border-b border-primary/20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <a href="#home" onClick={(e) => handleAnchorClick(e, "#home")} className="flex items-center">
              <Image
                src="/logo.png"
                alt="Viki System Logo"
                width={48}
                height={48}
                className="h-12 w-12 transition-all duration-300 hover:opacity-80"
                priority
              />
            </a>
            <div className="hidden lg:flex gap-6">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-200 relative group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:block">
            <a href="https://www.vikisys.com/web/" target="_blank" rel="noopener noreferrer">
              <button className="neon-button">Get Started</button>
            </a>
          </div>

          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <button className="text-foreground hover:text-primary transition-all duration-200 p-2 rounded-lg hover:bg-primary/10">
                <Menu size={24} />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-card border-border">
              <div className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    className="text-foreground hover:text-primary transition-colors px-2 py-1 rounded hover:bg-primary/10"
                  >
                    {item.label}
                  </a>
                ))}
                <a href="https://www.vikisys.com/web/" target="_blank" rel="noopener noreferrer">
                  <button className="neon-button w-full mt-4">Get Started</button>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
