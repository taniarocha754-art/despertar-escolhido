"use client"

import { useEffect, useRef, useState } from "react"
import { 
  Brain, 
  Heart, 
  Shield, 
  TrendingUp, 
  Zap, 
  Eye, 
  Mountain, 
  Crown, 
  Target, 
  Compass 
} from "lucide-react"

const benefits = [
  { icon: Brain, title: "Clareza Mental", description: "Pensamentos organizados e decisões certeiras" },
  { icon: Heart, title: "Paz Interior", description: "Tranquilidade que vem de dentro para fora" },
  { icon: Shield, title: "Controle Emocional", description: "Domínio sobre suas reações e sentimentos" },
  { icon: TrendingUp, title: "Prosperidade", description: "Abundância em todas as áreas da vida" },
  { icon: Zap, title: "Energia Elevada", description: "Vitalidade e disposição renovadas" },
  { icon: Eye, title: "Consciência Espiritual", description: "Conexão profunda com o seu eu superior" },
  { icon: Mountain, title: "Mentalidade Forte", description: "Resiliência diante de qualquer desafio" },
  { icon: Crown, title: "Confiança", description: "Autoestima inabalável e presença marcante" },
  { icon: Target, title: "Foco Mental", description: "Concentração absoluta nos seus objetivos" },
  { icon: Compass, title: "Sensação de Propósito", description: "Clareza sobre sua missão de vida" }
]

function BenefitCard({ 
  benefit, 
  index, 
  isVisible 
}: { 
  benefit: typeof benefits[0]
  index: number
  isVisible: boolean 
}) {
  const Icon = benefit.icon
  
  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-white/[0.06] transition-all duration-700 ease-out hover:-translate-y-1 sm:rounded-2xl ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: isVisible ? `${index * 60}ms` : '0ms' }}
    >
      {/* Background */}
      <div className="glass absolute inset-0" />
      
      {/* Glow on hover */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute left-1/2 top-0 h-24 w-24 -translate-x-1/2 rounded-full bg-primary/20 blur-2xl" />
      </div>
      
      {/* Content */}
      <div className="relative p-4 sm:p-5">
        {/* Icon */}
        <div className="relative mb-3 sm:mb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-primary/20 bg-gradient-to-br from-primary/15 to-primary/5 shadow-[0_0_15px_rgba(180,140,60,0.1)] transition-all duration-500 group-hover:scale-105 group-hover:border-primary/35 group-hover:shadow-[0_0_25px_rgba(180,140,60,0.2)] sm:h-12 sm:w-12 sm:rounded-xl">
            <Icon className="h-5 w-5 text-primary/80 transition-colors duration-300 group-hover:text-primary sm:h-6 sm:w-6" />
          </div>
        </div>
        
        {/* Text */}
        <h3 className="mb-1.5 font-serif text-base font-semibold text-gold-light/90 transition-colors duration-300 group-hover:text-gold-light sm:text-lg">
          {benefit.title}
        </h3>
        <p className="text-xs leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-muted-foreground/90 sm:text-sm">
          {benefit.description}
        </p>
      </div>
      
      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/0 to-transparent transition-all duration-500 group-hover:via-primary/40" />
      
      {/* Hover border */}
      <div className="pointer-events-none absolute inset-0 rounded-xl border border-primary/0 transition-colors duration-500 group-hover:border-primary/20 sm:rounded-2xl" />
    </div>
  )
}

export function BenefitsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section 
      ref={sectionRef}
      className="relative overflow-hidden bg-background px-5 py-20 sm:px-8 sm:py-28 md:py-32"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.03] blur-3xl sm:h-[800px] sm:w-[800px]" />
        <div className="absolute left-[15%] top-20 h-48 w-48 rounded-full bg-primary/[0.04] blur-3xl sm:h-64 sm:w-64" style={{ animation: 'pulse 6s ease-in-out infinite' }} />
        <div className="absolute bottom-20 right-[15%] h-56 w-56 rounded-full bg-primary/[0.03] blur-3xl sm:h-72 sm:w-72" style={{ animation: 'pulse 8s ease-in-out infinite' }} />
      </div>

      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(180,140,60,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(180,140,60,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center sm:mb-14 md:mb-16">
          <div className={`mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-gradient-to-r from-primary/10 to-primary/5 px-4 py-2 transition-all duration-700 sm:mb-6 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <div className="h-1.5 w-1.5 rounded-full bg-primary" style={{ animation: 'pulse 2s ease-in-out infinite' }} />
            <span className="text-xs font-medium tracking-wide text-primary/90 sm:text-sm">
              Transformação Completa
            </span>
          </div>
          
          <h2 className={`mb-4 font-serif text-2xl font-bold tracking-tight transition-all duration-700 delay-100 sm:mb-6 sm:text-3xl md:text-4xl lg:text-5xl ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <span className="gradient-gold-text text-glow">O QUE VOCÊ VAI DESPERTAR</span>
          </h2>
          
          <p className={`mx-auto max-w-xl text-base text-muted-foreground transition-all duration-700 delay-200 sm:text-lg md:text-xl ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            Após aplicar o método, sua mente começa a enxergar a vida de forma completamente diferente.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {benefits.map((benefit, index) => (
            <BenefitCard 
              key={benefit.title}
              benefit={benefit}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Bottom accent */}
        <div className={`mt-12 text-center transition-all duration-700 delay-700 sm:mt-14 md:mt-16 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className="inline-flex items-center gap-3 text-primary/50">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-primary/40 sm:w-12" />
            <span className="text-xs font-medium uppercase tracking-widest sm:text-sm">10 Pilares do Despertar</span>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-primary/40 sm:w-12" />
          </div>
        </div>
      </div>

      {/* Bottom vignette */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent sm:h-32" />
      
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
    </section>
  )
}
