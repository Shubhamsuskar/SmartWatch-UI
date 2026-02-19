"use client"

import { motion } from "framer-motion"
import {
  Droplets,
  Battery,
  Bluetooth,
  Smartphone,
  Shield,
  Zap,
} from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const gridFeatures = [
  {
    icon: Droplets,
    title: "Water Resistant",
    description: "5ATM water resistance rating. Swim, shower, or brave the rain without worry.",
  },
  {
    icon: Battery,
    title: "14-Day Battery",
    description: "Industry-leading battery life that keeps up with your lifestyle, not the other way around.",
  },
  {
    icon: Bluetooth,
    title: "Seamless Sync",
    description: "Bluetooth 5.3 with instant sync to your phone, earbuds, and smart home devices.",
  },
  {
    icon: Smartphone,
    title: "Smart Notifications",
    description: "Calls, messages, and app alerts right on your wrist. Stay connected, stay focused.",
  },
  {
    icon: Shield,
    title: "Health Insights",
    description: "Blood oxygen, stress levels, and menstrual tracking powered by advanced AI analytics.",
  },
  {
    icon: Zap,
    title: "Quick Charge",
    description: "From zero to a full day in just 15 minutes. Fast charging for those who never stop.",
  },
]

export function FeatureGrid() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[300px] h-[300px] rounded-full bg-primary/3 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="mb-3 text-sm font-medium tracking-[0.3em] uppercase text-primary">
            More to Discover
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Engineered Without Compromise
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridFeatures.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
              }
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
              className="group relative rounded-2xl border border-border/40 p-8 transition-all duration-500 hover:border-primary/30 hover:scale-[1.02] overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
                backdropFilter: "blur(12px)",
              }}
            >
              {/* Glassmorphism shine */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />

              {/* Glow effect on hover */}
              <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/10 via-transparent to-transparent blur-sm" />

              <div className="relative z-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 mb-5 transition-all duration-500 group-hover:bg-primary/15 group-hover:shadow-[0_0_15px_rgba(0,200,200,0.15)]">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
