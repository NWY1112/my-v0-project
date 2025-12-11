"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const dashboardImages = [
    {
      src: "/map-view-severity.jpg",
      alt: "Map View Dashboard - Severity Monitoring",
    },
    {
      src: "/dashboard-mong-man-wai-college.jpg",
      alt: "Mong Man Wai College - Indoor Air Quality",
    },
    {
      src: "/dashboard-car-park.jpg",
      alt: "Car Park Monitoring Dashboard",
    },
    {
      src: "/dashboard-energy-monitoring.jpg",
      alt: "Energy Monitoring Dashboard",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % dashboardImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + dashboardImages.length) % dashboardImages.length)
  }

  // Auto-play carousel every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % dashboardImages.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [dashboardImages.length])

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-36 pb-20"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]" />

      {/* Subtle radial overlay for depth */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-8 tracking-tight leading-tight">
            Simplify Your IoT Journey With <span className="text-white">IoTHub</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-foreground/70 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Reduce costs, accelerate deployment, and unify your IoT ecosystem with an AI-Powered, No-Code platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex gap-4 justify-center flex-wrap mb-12"
        >
          <a href="https://www.vikisys.com/web/" target="_blank" rel="noopener noreferrer">
            <button className="neon-button glow-neon">Get Started</button>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 flex justify-center"
        >
          <div className="relative rounded-2xl overflow-hidden border border-border/50 bg-gradient-to-b from-primary/10 to-transparent p-4 backdrop-blur-sm max-w-4xl w-full">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20 opacity-50" />
            <div className="relative bg-card/50 rounded-lg p-4">
              <div className="relative">
                <div
                  className="w-full bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-border/30 flex items-center justify-center overflow-hidden"
                  style={{ aspectRatio: "905/559" }}
                >
                  {dashboardImages.map((image, index) => (
                    <motion.img
                      key={index}
                      src={image.src}
                      alt={image.alt}
                      className="absolute w-full h-full object-cover rounded-lg"
                      initial={{ opacity: 0 }}
                      animate={{
                        opacity: currentSlide === index ? 1 : 0,
                        scale: currentSlide === index ? 1 : 1.05,
                      }}
                      transition={{ duration: 0.7, ease: "easeInOut" }}
                    />
                  ))}
                </div>

                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-background/80 hover:bg-background/90 border border-border/50 rounded-full p-3 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-primary/50 group"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
                </button>

                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-background/80 hover:bg-background/90 border border-border/50 rounded-full p-3 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-primary/50 group"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
                </button>

                {/* Dot navigation indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                  {dashboardImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        currentSlide === index
                          ? "bg-gradient-to-r from-primary to-secondary scale-110 shadow-lg shadow-primary/50"
                          : "bg-muted/50 hover:bg-muted/80 hover:scale-105"
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
              {/* End of carousel replacement */}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
