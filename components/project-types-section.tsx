"use client"

import { motion } from "framer-motion"
import { Building2, Shield, Wrench, HardHat } from "lucide-react"

export default function ProjectTypesSection() {
  const projectTypes = [
    {
      title: "Building Quality Enhancement",
      icon: Building2,
      services: ["Temperature & Humidity Monitoring", "Indoor Air Quality Monitoring", "Smart Bin Monitoring"],
    },
    {
      title: "Building Safety",
      icon: Shield,
      services: [
        "Emergency Door Monitoring",
        "Water Leakage",
        "Smoke Detection",
        "EV Charging Station Temperature Monitoring",
        "Equipment Temperature Monitoring",
      ],
    },
    {
      title: "Building Maintenance",
      icon: Wrench,
      services: ["Lift Monitoring", "EV Parking Space Monitoring", "Chiller Monitoring", "Noise Level Monitoring"],
    },
    {
      title: "Construction Safety",
      icon: HardHat,
      services: [
        "Flooding Detection",
        "Bamboo Scaffolding Tie Rod Detachment Monitoring",
        "Extreme Weather Alert",
        "River Level Monitoring",
      ],
    },
  ]

  return (
    <section id="projects" className="relative py-20 md:py-32 px-4 bg-background overflow-hidden">
      {/* Starfield background */}
      <div className="absolute inset-0 opacity-50">
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Number.POSITIVE_INFINITY,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Supported Project Types</h2>
          <p className="text-foreground/60">Comprehensive solutions for every building scenario</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
          viewport={{ once: true }}
        >
          {projectTypes.map((project, index) => {
            const Icon = project.icon

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative rounded-xl bg-gradient-to-br from-card/80 to-card/40 border border-primary/30 hover:border-primary/60 transition-all duration-300 p-6"
              >
                <div className="flex flex-col md:flex-row items-start md:items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors md:pt-3">
                    {project.title}
                  </h3>
                </div>

                <ul className="space-y-3">
                  {project.services.map((service, serviceIndex) => (
                    <li key={serviceIndex} className="flex items-start gap-3 text-sm">
                      <span className="text-primary mt-1">◆</span>
                      <span className="text-foreground/70">{service}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
