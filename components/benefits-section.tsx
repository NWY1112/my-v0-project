"use client"

import { motion } from "framer-motion"
import { Users, Wrench } from "lucide-react"

export default function BenefitsSection() {
  const organizationsBenefits = [
    {
      title: "Cost Optimization",
      description: "Optimize individual project costs, and unify projects into a city-wide network",
      metric: "40%+",
    },
    {
      title: "Faster Deployment",
      description: "IoTHub helps organizations deploy IoT solutions rapidly",
      metric: "10x",
    },
    {
      title: "Operational Efficiency",
      description: "Enhance efficiency, enable cross-department collaboration, and drive measurable cost savings",
      metric: "↑ 95%",
    },
    {
      title: "City-wide Intelligence",
      description: "Real-time insights and unified management across all IoT projects",
      metric: "Real-time",
    },
  ]

  const contractorsBenefits = [
    {
      title: "Easy Implementation",
      description: "IoTHub helps system integrators deploy smart solutions quickly without IT headaches",
      metric: "Days",
    },
    {
      title: "Quick Delivery",
      description: "Launch projects faster than competitors and eliminate IT complexities",
      metric: "50%",
    },
    {
      title: "Low Maintenance",
      description: "Minimal ongoing support and updates needed after deployment",
      metric: "Low",
    },
    {
      title: "Higher Profits",
      description:
        "Increase profitability with scalable IoT services, automated workflows, and recurring revenue streams",
      metric: "3x",
    },
  ]

  return (
    <section id="benefits" className="relative py-20 md:py-32 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Who Benefits & How</h2>
          <p className="text-lg text-foreground/60">Different solutions for different users - tailored to your role</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Organizations Benefit */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-primary/0" />
            <div className="p-8 md:p-12 bg-gradient-to-br from-primary/5 via-card/50 to-card border border-primary/30 rounded-2xl hover:border-primary/60 transition-all duration-300">
              <div className="flex flex-col items-start md:flex-row md:items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-foreground">For Organizations</h3>
                  <p className="text-sm text-foreground/60">Enterprise & Smart City Teams</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {organizationsBenefits.map((benefit, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="p-4 bg-primary/10 rounded-lg border border-primary/20 hover:bg-primary/15 transition-colors"
                  >
                    <div className="text-2xl font-bold text-primary mb-2">{benefit.metric}</div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">{benefit.title}</h4>
                    <p className="text-xs text-foreground/60">{benefit.description}</p>
                  </motion.div>
                ))}
              </div>

              <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm font-medium text-foreground/80">
                  ✓ Enterprise-grade security & compliance included
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contractors Benefit */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -right-4 top-0 bottom-0 w-1 bg-gradient-to-b from-secondary to-secondary/0" />
            <div className="p-8 md:p-12 bg-gradient-to-br from-secondary/5 via-card/50 to-card border border-secondary/30 rounded-2xl hover:border-secondary/60 transition-all duration-300">
              <div className="flex flex-col items-start md:flex-row md:items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-xl bg-secondary/20 flex items-center justify-center">
                  <Wrench className="w-8 h-8 text-secondary" />
                </div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-foreground">For Contractors</h3>
                  <p className="text-sm text-foreground/60">Service Providers & Specialists</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {contractorsBenefits.map((benefit, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="p-4 bg-secondary/10 rounded-lg border border-secondary/20 hover:bg-secondary/15 transition-colors"
                  >
                    <div className="text-2xl font-bold text-secondary mb-2">{benefit.metric}</div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">{benefit.title}</h4>
                    <p className="text-xs text-foreground/60">{benefit.description}</p>
                  </motion.div>
                ))}
              </div>

              <div className="p-4 bg-secondary/5 rounded-lg border border-secondary/20">
                <p className="text-sm font-medium text-foreground/80">✓ Comprehensive training & 24/7 support</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
