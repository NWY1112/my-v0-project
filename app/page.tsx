"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import FeatureCards from "@/components/feature-cards"
import SolutionsSection from "@/components/solutions-section"
import BenefitsSection from "@/components/benefits-section"
import TrustedBySection from "@/components/trusted-by-section"
import ProjectTypesSection from "@/components/project-types-section"
import MultiBrandSection from "@/components/multi-brand-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function Home() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return null
  }

  return (
    <main className="relative overflow-hidden">
      <Navigation />
      <HeroSection />
      <FeatureCards />
      <SolutionsSection />
      <BenefitsSection />
      <TrustedBySection />
      <ProjectTypesSection />
      <MultiBrandSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
