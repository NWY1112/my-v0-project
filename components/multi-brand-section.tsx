"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

export default function MultiBrandSection() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)

  const toggleCategory = (categoryName: string) => {
    setExpandedCategory((prev) => (prev === categoryName ? null : categoryName))
  }

  const sensorCategories = [
    {
      name: "IAQ",
      sensors: [
        { name: "IAQ Sensor CO2, PM2.5", model: "LRS10701-CPVF", brand: "Senso 8" },
        { name: "IAQ Sensor NH3, H2S", model: "LRS10701-AH00", brand: "Senso 8" },
        { name: "Ambient Temperature And Humidity Sensor", model: "SEN20100", brand: "Senso 8" },
        { name: "IAQ Sensor 4-in-1", model: "AM104", brand: "Milesight" },
        { name: "IAQ Sensor", model: "AM107", brand: "Milesight" },
        { name: "IAQ Sensor", model: "AM307", brand: "Milesight" },
        { name: "IAQ Sensor", model: "AM319", brand: "Milesight" },
      ],
    },
    {
      name: "Power Meter",
      sensors: [
        { name: "Power Meter Single Phase", model: "LRS2M001-4PSP", brand: "Senso 8" },
        { name: "Power Meter Three Phase", model: "LRS2M001-4PSP", brand: "Senso 8" },
      ],
    },
    {
      name: "Water Leakage",
      sensors: [
        { name: "Water Leakage", model: "LRS20310", brand: "Senso 8" },
        { name: "Leak Detection Sensor", model: "EM300-SLD", brand: "Milesight" },
      ],
    },
    {
      name: "Distance",
      sensors: [
        { name: "Distance Sensor", model: "LRS20LD0", brand: "Senso 8" },
        { name: "Distance Sensor", model: "EM400_TLD", brand: "REC Green" },
      ],
    },
    {
      name: "Smoke Detector",
      sensors: [
        { name: "Smoke Detector ND03", model: "ND03", brand: "REC Green" },
        { name: "Smoke Detector ND04", model: "ND04", brand: "REC Green" },
      ],
    },
    {
      name: "Others",
      sensors: [
        { name: "Open/Close Sensor", model: "LRS20600", brand: "Senso 8" },
        { name: "Siren", model: "R602A", brand: "Netvox" },
        { name: "Smart Button", model: "WS101", brand: "Milesight" },
        { name: "Multifunction Control Box", model: "R831D", brand: "Netvox" },
        { name: "RGT NB-IoT Module", model: "NB-UL-1001", brand: "REC Green" },
        { name: "Portable Socket", model: "WS523", brand: "Milesight" },
        { name: "PIR & Light Sensor", model: "WS202", brand: "Milesight" },
        { name: "* Parking Sensor", model: "R719A", brand: "Netvox" },
      ],
    },
    {
      name: "Occupancy",
      sensors: [
        { name: "Toilet Occupancy", model: "R718PQA", brand: "Netvox" },
        { name: "Bathroom Occupancy", model: "VS330", brand: "Milesight" },
        { name: "People Counting", model: "VS121", brand: "Milesight" },
      ],
    },
  ]

  return (
    <section id="support" className="relative py-20 md:py-32 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Multi-Brand Sensor{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Support</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl">
            IoTHub seamlessly integrates with all major IoT sensor manufacturers, giving you the freedom to choose the
            best devices for your project.
          </p>
        </motion.div>

        <div className="space-y-4">
          {sensorCategories.map((category, categoryIndex) => {
            const isExpanded = expandedCategory === category.name
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.05 }}
                viewport={{ once: true }}
                className="border border-border rounded-lg overflow-hidden bg-card/30"
              >
                <button
                  onClick={() => toggleCategory(category.name)}
                  className="w-full flex items-center justify-between p-6 hover:bg-card/50 transition-colors duration-200"
                >
                  <div className="flex items-center gap-4">
                    <h3 className="text-xl md:text-2xl font-bold text-primary">{category.name}</h3>
                    <span className="text-sm text-foreground/50 bg-primary/10 px-3 py-1 rounded-full">
                      {category.sensors.length} {category.sensors.length === 1 ? "sensor" : "sensors"}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 text-primary transition-transform duration-300 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: isExpanded ? "auto" : 0,
                    opacity: isExpanded ? 1 : 0,
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {category.sensors.map((sensor, sensorIndex) => (
                      <motion.div
                        key={sensorIndex}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2, delay: sensorIndex * 0.03 }}
                        className="p-4 rounded-lg bg-background/50 border border-border hover:border-primary/50 hover:bg-card/80 transition-all duration-300"
                      >
                        <h4 className="font-semibold text-foreground mb-2 text-sm leading-tight text-left">
                          {sensor.name}
                        </h4>
                        <p className="text-foreground/90 font-mono text-xs mb-1 text-left">{sensor.model}</p>
                        <p className="text-foreground/50 text-xs text-left">{sensor.brand}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
