"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function TrustedBySection() {
  const partners = [
    { name: "Paul Y. Engineering", logo: "/paul-y-logo.png" },
    { name: "Alchmex - Paul Y Joint Venture", logo: "/alchmex-paul-y-logo.png" },
    { name: "Shun Hing Group", logo: "/shun-hing-logo.png" },
    { name: "Airport Authority Hong Kong", logo: "/airport-authority-logo.png" },
    { name: "MTR", logo: "/mtr-logo.png" },
    { name: "REC GREEN Technologies", logo: "/rec-green-logo.png" },
    { name: "Hitachi", logo: "/hitachi-logo.png" },
    { name: "Highways Department", logo: "/highways-dept-logo.png" },
  ]

  return (
    <section id="partners" className="relative py-20 md:py-32 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-foreground text-center mb-16"
        >
          Trusted by Industry Leaders
        </motion.h2>

        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-8 md:gap-12"
            initial={{ x: 0 }}
            animate={{ x: -1000 }}
            transition={{
              duration: 30,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            {[...partners, ...partners].map((partner, index) => (
              <motion.div
                key={index}
                className="flex-shrink-0 w-40 flex items-center justify-center rounded-lg bg-white border border-border/30"
              >
                <Image
                  src={partner.logo || "/placeholder.svg"}
                  alt={`${partner.name} logo`}
                  width={160}
                  height={80}
                  className="w-full h-full object-contain"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
