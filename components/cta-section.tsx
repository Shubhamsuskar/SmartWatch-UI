"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function CTASection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="cta" className="relative py-32 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              "radial-gradient(ellipse at 30% 50%, rgba(0,200,200,0.08) 0%, transparent 60%)",
              "radial-gradient(ellipse at 70% 50%, rgba(0,200,200,0.08) 0%, transparent 60%)",
              "radial-gradient(ellipse at 30% 50%, rgba(0,200,200,0.08) 0%, transparent 60%)",
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 rounded-full bg-primary/40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -(20 + Math.random() * 40), 0],
              x: [0, (Math.random() - 0.5) * 30, 0],
              opacity: [0.1, 0.6, 0.1],
            }}
            transition={{
              duration: 4 + Math.random() * 6,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-3 text-sm font-medium tracking-[0.3em] uppercase text-primary">
            Available Now
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground text-balance leading-[1.1]">
            Your Wrist Deserves
            <br />
            <span className="text-primary">Better</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Starting at $399. Free shipping worldwide. 30-day return policy.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={
              isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#"
              className="group flex items-center gap-2 rounded-full bg-primary px-10 py-4 text-base font-semibold text-primary-foreground transition-all hover:shadow-[0_0_40px_rgba(0,200,200,0.4)] hover:scale-105 active:scale-95"
            >
              Pre-order Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#"
              className="rounded-full border border-border px-10 py-4 text-base font-semibold text-foreground transition-all hover:bg-secondary hover:border-primary/30"
            >
              Compare Models
            </a>
          </motion.div>

          <p className="mt-6 text-xs text-muted-foreground">
            Ships within 5-7 business days. Cancel anytime before shipment.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
