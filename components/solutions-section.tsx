"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function SolutionsSection() {
  const solutions = [
    {
      title: "Geographic Information System",
      description:
        "Reduced maintenance response time by 30% with real-time monitoring of 1,800+ traffic lights, 200+ pumps, and 600+ lifts.",
      screenshot: "/emsd-dashboard.jpg",
      clientLogos: ["/emsd-logo.png"],
      useFullWidth: true,
    },
    {
      title: "Early Rainstorm & Typhoon Alert System",
      description:
        "Implemented a flood monitoring system for the Central Kowloon Route, enhancing early warning capabilities and reducing response time by 35%.",
      screenshot: "/ertas-rainfall-dashboard.jpg",
      clientLogos: ["/highways-dept-logo.png", "/arup-mott-logo.png", "/paul-y-logo.png"],
    },
    {
      title: "Integrated Fridge Monitoring System",
      description:
        "Deployed 126 sensors for fridge monitoring, pumps, and lifts, reducing energy wastage by 20% and preventing critical equipment failure.",
      screenshot: "/ifms-sensor-status.jpg",
      clientLogos: ["/emsd-logo.png"],
      useFullWidth: true,
    },
  ]

  return (
    <section id="solutions" className="relative py-20 md:py-32 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Solutions in Action</h2>
          <p className="text-foreground/60">Real-world implementations across various industries</p>
        </motion.div>

        <div className="flex flex-col md:flex-row md:overflow-x-auto md:snap-x md:snap-mandatory gap-6 md:gap-8 pb-4 md:pb-6 md:-mx-4 md:px-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex-shrink-0 w-full md:w-[480px] md:snap-start group"
            >
              <div className="relative h-full p-6 bg-card/50 backdrop-blur border border-border rounded-xl hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />

                <div className="relative space-y-4">
                  <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-muted">
                    <Image
                      src={solution.screenshot || "/placeholder.svg"}
                      alt={solution.title}
                      fill
                      className={solution.useFullWidth ? "object-cover" : "object-contain"}
                    />
                  </div>

                  <h3 className="text-xl font-semibold text-foreground leading-tight">{solution.title}</h3>

                  <p className="text-foreground/70 leading-relaxed text-sm">{solution.description}</p>

                  <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border/50">
                    {solution.clientLogos.map((logo, logoIndex) => (
                      <div key={logoIndex} className="relative h-12 w-24">
                        <Image
                          src={logo || "/placeholder.svg"}
                          alt={`Client logo ${logoIndex + 1}`}
                          fill
                          className="object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
