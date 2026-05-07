"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles, Brain, Eye } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Quebra das Crenças Limitantes",
    description: "Identifique e dissolva os bloqueios mentais que te impedem de alcançar seu verdadeiro potencial. Técnicas profundas para liberar padrões inconscientes.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Reprogramação Mental Guiada",
    description: "Áudios e exercícios exclusivos para instalar novos padrões de pensamento, crenças fortalecedoras e uma mentalidade de abundância.",
    icon: Brain,
  },
  {
    number: "03",
    title: "Despertar da Consciência",
    description: "O estágio final da transformação. Conecte-se com sua essência mais profunda e desperte para uma nova realidade de clareza e propósito.",
    icon: Eye,
  },
]

export function MethodSection() {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const stepRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    stepRefs.current.forEach((ref, index) => {
      if (!ref) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleSteps((prev) => {
                if (!prev.includes(index)) {
                  return [...prev, index]
                }
                return prev
              })
            }
          })
        },
        { threshold: 0.2 }
      )

      observer.observe(ref)
      observers.push(observer)
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-background px-5 py-20 sm:px-8 sm:py-28 md:py-32"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(180,140,60,0.06)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_100%,rgba(180,140,60,0.04)_0%,transparent_40%)]" />

      {/* Floating orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div 
          className="absolute left-1/2 top-[10%] h-72 w-72 -translate-x-1/2 rounded-full bg-primary/8 blur-3xl sm:h-96 sm:w-96"
          style={{ animation: "pulse 8s ease-in-out infinite" }}
        />
        <div 
          className="absolute bottom-[20%] right-[10%] h-48 w-48 rounded-full bg-primary/5 blur-3xl sm:h-64 sm:w-64"
          style={{ animation: "pulse 10s ease-in-out infinite 2s" }}
        />
      </div>

      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(180, 140, 60, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(180, 140, 60, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "100px 100px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-14 text-center sm:mb-16 md:mb-20">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 sm:mb-8">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium uppercase tracking-wider text-primary/80 sm:text-sm">O Método</span>
          </div>

          <h2 className="mb-4 font-serif text-3xl font-bold tracking-tight sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="gradient-gold-text text-glow">DESPERTAR 21</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
            Um processo criado para desbloquear sua mente, reprogramar seus padrões internos e despertar sua verdadeira consciência.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-5 sm:space-y-6 md:space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isVisible = visibleSteps.includes(index)

            return (
              <div
                key={index}
                ref={(el) => { stepRefs.current[index] = el }}
                className={`group relative transition-all duration-800 ease-out ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Card */}
                <div className="glass-strong relative overflow-hidden rounded-2xl border border-white/[0.06] p-5 transition-all duration-500 group-hover:border-primary/20 sm:rounded-3xl sm:p-8 md:p-10">
                  {/* Hover glow */}
                  <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(180,140,60,0.06)_0%,transparent_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100 sm:rounded-3xl" />

                  {/* Border glow on hover */}
                  <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:rounded-3xl" style={{ boxShadow: "inset 0 0 0 1px rgba(180, 140, 60, 0.2)" }} />

                  <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8 md:gap-10">
                    {/* Number */}
                    <div className="flex-shrink-0">
                      <div className="relative flex h-16 w-16 items-center justify-center rounded-xl border border-primary/20 bg-gradient-to-br from-primary/10 to-primary/[0.02] sm:h-20 sm:w-20 md:h-24 md:w-24 md:rounded-2xl">
                        <span className="gradient-gold-text font-serif text-3xl font-bold sm:text-4xl md:text-5xl">
                          {step.number}
                        </span>

                        {/* Icon overlay */}
                        <div className="gradient-gold absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-lg shadow-[0_4px_20px_rgba(180,140,60,0.3)] sm:h-10 sm:w-10 md:h-11 md:w-11">
                          <Icon className="h-4 w-4 text-background sm:h-5 sm:w-5" />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="mb-2 font-serif text-xl font-semibold tracking-tight text-foreground/95 transition-colors duration-300 group-hover:text-gold-light sm:mb-3 sm:text-2xl md:text-3xl">
                        {step.title}
                      </h3>
                      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
                        {step.description}
                      </p>
                    </div>

                    {/* Arrow indicator */}
                    <div className="hidden h-12 w-12 items-center justify-center rounded-full border border-primary/25 bg-gradient-to-br from-primary/15 to-primary/5 opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100 lg:flex">
                      <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>

                  {/* Decorative line */}
                  <div className="absolute bottom-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent sm:left-8 sm:right-8 md:left-10 md:right-10" />
                </div>

                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div 
                    className={`absolute left-8 top-full h-5 w-px bg-gradient-to-b from-primary/30 to-transparent transition-opacity duration-500 delay-300 sm:left-14 sm:h-6 md:left-[72px] md:h-8 ${
                      isVisible ? "opacity-100" : "opacity-0"
                    }`}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.05); }
        }
      `}</style>
    </section>
  )
}
