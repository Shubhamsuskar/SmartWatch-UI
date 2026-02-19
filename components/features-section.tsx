"use client"

import { motion } from "framer-motion"
import { Heart, Moon, MapPin, Dumbbell } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const features = [
  {
    icon: Heart,
    title: "Heart Rate Tracking",
    description:
      "Continuous heart rate monitoring with clinical-grade accuracy. Know your heart inside out, 24/7.",
  },
  {
    icon: Moon,
    title: "Sleep Monitoring",
    description:
      "Advanced sleep analysis tracks REM, deep, and light sleep cycles. Wake up to insights that matter.",
  },
  {
    icon: MapPin,
    title: "Precision GPS",
    description:
      "Multi-band GPS with route mapping and elevation tracking. Navigate your fitness journey with confidence.",
  },
  {
    icon: Dumbbell,
    title: "Workout Modes",
    description:
      "Over 100 workout modes with real-time metrics and form guidance. From HIIT to yoga, we have you covered.",
  },
]

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0]
  index: number
}) {
  const { ref, isInView } = useScrollAnimation()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      className="group relative"
    >
      <div className="relative flex flex-col md:flex-row items-start gap-6 rounded-2xl border border-border/50 bg-card/50 p-8 backdrop-blur-sm transition-all duration-500 hover:border-primary/30 hover:bg-card/80 hover:shadow-[0_0_40px_rgba(0,200,200,0.06)]">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 transition-all duration-500 group-hover:bg-primary/20 group-hover:shadow-[0_0_20px_rgba(0,200,200,0.15)]">
          <feature.icon className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            {feature.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {feature.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export function FeaturesSection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="features" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-primary/3 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="mb-3 text-sm font-medium tracking-[0.3em] uppercase text-primary">
            Capabilities
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Built for the Relentless
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Every feature engineered to push boundaries and redefine what a smartwatch can do.
          </p>
        </motion.div>

        <div className="flex flex-col gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
