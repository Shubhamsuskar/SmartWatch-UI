"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { motion } from "framer-motion"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const stats = [
  {
    label: "Steps Tracked",
    target: 12480,
    suffix: "",
    color: "text-primary",
    ringColor: "stroke-primary",
    progress: 85,
  },
  {
    label: "Heart Rate",
    target: 72,
    suffix: " bpm",
    color: "text-red-400",
    ringColor: "stroke-red-400",
    progress: 72,
  },
  {
    label: "Calories Burned",
    target: 847,
    suffix: " kcal",
    color: "text-amber-400",
    ringColor: "stroke-amber-400",
    progress: 65,
  },
  {
    label: "Sleep Hours",
    target: 7.5,
    suffix: " hrs",
    color: "text-blue-400",
    ringColor: "stroke-blue-400",
    progress: 90,
  },
]

function AnimatedCounter({
  target,
  suffix,
  isInView,
}: {
  target: number
  suffix: string
  isInView: boolean
}) {
  const [count, setCount] = useState(0)
  const hasAnimated = useRef(false)

  const animate = useCallback(() => {
    if (hasAnimated.current) return
    hasAnimated.current = true
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current * 10) / 10)
      }
    }, duration / steps)
  }, [target])

  useEffect(() => {
    if (isInView) animate()
  }, [isInView, animate])

  const display = Number.isInteger(target)
    ? Math.floor(count).toLocaleString()
    : count.toFixed(1)

  return (
    <span>
      {display}
      {suffix}
    </span>
  )
}

function ProgressRing({
  progress,
  color,
  isInView,
}: {
  progress: number
  color: string
  isInView: boolean
}) {
  const radius = 54
  const circumference = 2 * Math.PI * radius

  return (
    <svg className="h-36 w-36 -rotate-90" viewBox="0 0 120 120">
      <circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        className="text-secondary"
      />
      <motion.circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        className={color}
        initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
        animate={
          isInView
            ? {
                strokeDashoffset:
                  circumference - (progress / 100) * circumference,
              }
            : { strokeDashoffset: circumference }
        }
        transition={{ duration: 2, ease: "easeOut", delay: 0.3 }}
      />
    </svg>
  )
}

export function StatsSection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="stats" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/3 blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="mb-3 text-sm font-medium tracking-[0.3em] uppercase text-primary">
            Live Metrics
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Your Day, Quantified
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Real-time fitness data delivered to your wrist with clinical precision.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
              }
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="group flex flex-col items-center gap-4 rounded-2xl border border-border/50 bg-card/30 p-6 backdrop-blur-sm transition-all duration-500 hover:border-primary/20 hover:bg-card/50"
            >
              <div className="relative flex items-center justify-center">
                <ProgressRing
                  progress={stat.progress}
                  color={stat.ringColor}
                  isInView={isInView}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className={`text-lg font-bold ${stat.color}`}
                  >
                    <AnimatedCounter
                      target={stat.target}
                      suffix=""
                      isInView={isInView}
                    />
                  </span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <p className={`text-xs mt-1 ${stat.color}`}>
                  {stat.suffix.trim()}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
