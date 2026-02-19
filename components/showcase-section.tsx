"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const variants = [
  {
    name: "Midnight Black",
    color: "bg-foreground",
    image: "/images/watch-black.jpg",
    accent: "shadow-[0_0_40px_rgba(255,255,255,0.08)]",
  },
  {
    name: "Titanium Silver",
    color: "bg-muted-foreground",
    image: "/images/watch-silver.jpg",
    accent: "shadow-[0_0_40px_rgba(180,180,200,0.12)]",
  },
  {
    name: "Rose Gold",
    color: "bg-[#b08968]",
    image: "/images/watch-gold.jpg",
    accent: "shadow-[0_0_40px_rgba(176,137,104,0.15)]",
  },
]

export function ShowcaseSection() {
  const [activeVariant, setActiveVariant] = useState(0)
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="showcase" className="relative py-32 overflow-hidden">
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/3 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="mb-3 text-sm font-medium tracking-[0.3em] uppercase text-primary">
            Collection
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Choose Your Statement
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Three distinct finishes, each crafted to match your personal style.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Watch display */}
          <div className="relative flex-1 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-72 h-72 rounded-full bg-primary/5 blur-[80px]" />
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVariant}
                initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: 15 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={`relative rounded-3xl ${variants[activeVariant].accent}`}
              >
                <img
                  src={variants[activeVariant].image}
                  alt={`APEX Watch in ${variants[activeVariant].name}`}
                  width={400}
                  height={400}
                  className="rounded-3xl"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Variant selector */}
          <div className="flex flex-col gap-4 lg:w-80">
            {variants.map((variant, i) => (
              <motion.button
                key={variant.name}
                onClick={() => setActiveVariant(i)}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className={`group flex items-center gap-4 rounded-xl border p-5 text-left transition-all duration-300 ${
                  activeVariant === i
                    ? "border-primary/40 bg-primary/5 shadow-[0_0_20px_rgba(0,200,200,0.08)]"
                    : "border-border/50 bg-card/30 hover:border-border hover:bg-card/50"
                }`}
              >
                <div
                  className={`h-6 w-6 shrink-0 rounded-full ${variant.color} ring-2 transition-all ${
                    activeVariant === i
                      ? "ring-primary ring-offset-2 ring-offset-background"
                      : "ring-border ring-offset-1 ring-offset-background"
                  }`}
                />
                <div>
                  <p className={`font-semibold transition-colors ${activeVariant === i ? "text-foreground" : "text-muted-foreground"}`}>
                    {variant.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Premium finish
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
