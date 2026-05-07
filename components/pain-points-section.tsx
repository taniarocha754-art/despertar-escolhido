"use client"

import { useEffect, useRef, useState } from "react"
import { Brain, Heart, Lock, Compass, Zap, Users } from "lucide-react"

const painPoints = [
  {
    icon: Brain,
    title: "Ansiedade Constante",
    description: "Uma inquietação que nunca descansa, pensamentos que não param de girar."
  },
  {
    icon: Heart,
    title: "Sensação de Vazio",
    description: "Um buraco no peito que nada parece preencher, mesmo cercado de pessoas."
  },
  {
    icon: Lock,
    title: "Vida Travada",
    description: "Como se houvesse uma barreira invisível impedindo você de avançar."
  },
  {
    icon: Compass,
    title: "Falta de Propósito",
    description: "Acordar sem saber por que, viver no automático, sem direção clara."
  },
  {
    icon: Zap,
    title: "Baixa Energia",
    description: "Cansaço que não passa com descanso, uma exaustão que vem da alma."
  },
  {
    icon: Users,
    title: "Sensação de Não Pertencer",
    description: "Sentir-se diferente, deslocado, como se ninguém realmente te entendesse."
  }
]

export function PainPointsSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"))
            if (!visibleCards.includes(index)) {
              setVisibleCards((prev) => [...prev, index])
            }
          }
        })
      },
      { threshold: 0.15, rootMargin: "0px 0px -30px 0px" }
    )

    const cards = sectionRef.current?.querySelectorAll("[data-index]")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [visibleCards])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-background px-5 py-20 sm:px-8 sm:py-28 md:py-32"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(180,140,60,0.06)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(180,140,60,0.04)_0%,transparent_40%)]" />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(180, 140, 60, 0.4) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(180, 140, 60, 0.4) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-14 text-center sm:mb-16 md:mb-20">
          <h2 className="mx-auto max-w-[90%] font-serif text-2xl leading-tight text-foreground sm:max-w-none sm:text-3xl md:text-4xl lg:text-5xl">
            <span className="text-balance">
              Você sente que existe algo{" "}
              <span className="gradient-gold-text">bloqueando sua vida?</span>
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:mt-5 sm:text-lg md:mt-6 md:text-xl">
            Muitas pessoas ignoram os sinais até ser tarde demais.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {painPoints.map((point, index) => {
            const Icon = point.icon
            const isVisible = visibleCards.includes(index)
            
            return (
              <div
                key={index}
                data-index={index}
                className={`group relative transition-all duration-700 ease-out ${
                  isVisible 
                    ? "opacity-100 translate-y-0" 
                    : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                {/* Glow Effect */}
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-primary/20 via-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 blur-sm" />
                
                {/* Card */}
                <div className="glass relative h-full rounded-2xl border border-white/[0.06] p-5 transition-all duration-500 group-hover:border-primary/25 sm:p-6 md:p-7">
                  {/* Top highlight */}
                  <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  
                  {/* Icon */}
                  <div className="relative mb-4 sm:mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-gradient-to-br from-primary/15 to-primary/5 transition-all duration-500 group-hover:border-primary/35 group-hover:shadow-[0_0_25px_rgba(180,140,60,0.2)] sm:h-14 sm:w-14">
                      <Icon className="h-6 w-6 text-primary/80 transition-colors duration-500 group-hover:text-primary sm:h-7 sm:w-7" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="mb-2 font-serif text-lg font-medium text-foreground transition-colors duration-500 group-hover:text-gold-light sm:text-xl md:text-2xl">
                    {point.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {point.description}
                  </p>

                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-1/2 h-px w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom Vignette */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent sm:h-32" />
    </section>
  )
}
