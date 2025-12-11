"use client"

import { motion } from "framer-motion"

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-background/50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div className="text-center md:text-left">
            <p className="text-foreground/60">© {new Date().getFullYear()} IoTHub. All rights reserved.</p>
          </div>

          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Contact"].map((item) => (
              <a key={item} href="#" className="text-foreground/60 hover:text-primary transition-colors text-sm">
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
