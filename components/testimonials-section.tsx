"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Star } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Marathon Runner",
    quote:
      "The GPS accuracy is unreal. I have finally found a watch that keeps up with my training demands. The battery lasts through my longest runs.",
    rating: 5,
  },
  {
    name: "Sarah Chen",
    role: "Yoga Instructor",
    quote:
      "Sleep tracking changed my recovery game. I wake up knowing exactly how to plan my day. The design is so elegant I never take it off.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "CrossFit Athlete",
    quote:
      "100+ workout modes means I never have to compromise. From rowing to rope climbs, APEX tracks everything with precision.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const { ref, isInView } = useScrollAnimation()

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Parallax background image */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img
          src="/images/lifestyle.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="mb-3 text-sm font-medium tracking-[0.3em] uppercase text-primary">
            Community
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Loved by Athletes
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Join thousands who have transformed their fitness journey with APEX.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
              }
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="group rounded-2xl border border-border/40 p-8 transition-all duration-500 hover:border-primary/20"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
                backdropFilter: "blur(16px)",
              }}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-6">
                {`"${t.quote}"`}
              </p>
              <div>
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
