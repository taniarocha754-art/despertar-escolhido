"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Shield, Zap, Sparkles, Clock } from "lucide-react"

const offerItems = [
  "Método Despertar 21 completo",
  "Frequência dos Escolhidos",
  "Meditação guiada exclusiva",
  "Áudios subliminares de reprogramação",
  "Ritual da prosperidade",
  "Acesso imediato e vitalício",
]

export function OfferSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.15 }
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
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/8 blur-[120px] sm:h-[800px] sm:w-[800px]" />
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/12 blur-[80px] sm:h-[500px] sm:w-[500px]" style={{ animation: "pulse 4s ease-in-out infinite" }} />
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-primary/5 blur-[100px] sm:h-96 sm:w-96" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-primary/5 blur-[100px] sm:h-96 sm:w-96" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Header */}
        <div className={`mb-10 text-center transition-all duration-1000 sm:mb-12 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 sm:mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium uppercase tracking-wide text-primary sm:text-sm">
              Oferta Especial
            </span>
          </div>
          
          <h2 className="mb-3 font-serif text-2xl font-bold text-foreground sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
            <span className="gradient-gold-text text-glow">SEU DESPERTAR</span>
            <br />
            <span className="text-foreground/90">COMEÇA HOJE</span>
          </h2>
          
          <p className="mx-auto max-w-lg text-base text-muted-foreground sm:text-lg md:text-xl">
            Você está a apenas uma decisão de iniciar sua transformação.
          </p>
        </div>

        {/* Main Offer Card */}
        <div className={`relative transition-all duration-1000 delay-200 ${
          isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
        }`}>
          {/* Outer glow */}
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary/40 via-primary/50 to-primary/40 opacity-50 blur-xl sm:-inset-1.5 sm:rounded-3xl" style={{ animation: "pulse 3s ease-in-out infinite" }} />
          
          {/* Card */}
          <div className="glass-strong relative overflow-hidden rounded-2xl border border-primary/25 p-6 shadow-[0_0_60px_rgba(180,140,60,0.12)] sm:rounded-3xl sm:p-8 md:p-10">
            {/* Premium badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 sm:-top-4">
              <div className="gradient-gold rounded-full px-5 py-1.5 shadow-lg shadow-primary/30 sm:px-6 sm:py-2">
                <span className="text-xs font-bold tracking-wider text-background sm:text-sm">
                  ACESSO COMPLETO
                </span>
              </div>
            </div>

            {/* Offer items */}
            <div className="mb-8 mt-4 grid gap-3 sm:mb-10 sm:mt-6 sm:grid-cols-2 sm:gap-4">
              {offerItems.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3.5 transition-all duration-500 sm:p-4 ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: `${400 + index * 80}ms` }}
                >
                  <div className="gradient-gold flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full shadow-lg shadow-primary/25 sm:h-8 sm:w-8">
                    <Check className="h-3.5 w-3.5 text-background sm:h-4 sm:w-4" strokeWidth={3} />
                  </div>
                  <span className="text-sm font-medium text-foreground/90 sm:text-base">{item}</span>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="mb-8 h-px w-full bg-gradient-to-r from-transparent via-primary/25 to-transparent sm:mb-10" />

            {/* Price section */}
            <div className="mb-8 text-center sm:mb-10">
              <div className="mb-2 flex items-center justify-center gap-3 sm:gap-4">
                <span className="text-xl text-muted-foreground line-through sm:text-2xl">
                  R$197
                </span>
                <span className="rounded-full border border-red-500/30 bg-red-500/15 px-3 py-1 text-xs font-medium text-red-400 sm:text-sm">
                  -76% OFF
                </span>
              </div>
              
              <div className="flex items-baseline justify-center gap-1.5 sm:gap-2">
                <span className="text-xl text-muted-foreground sm:text-2xl">R$</span>
                <span className="gradient-gold-text text-glow-strong text-6xl font-bold sm:text-7xl md:text-8xl">
                  47
                </span>
              </div>
              
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                pagamento único • acesso vitalício
              </p>
            </div>

            {/* CTA Button */}
            <div className="group relative mb-6 sm:mb-8">
              {/* Button glow */}
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-primary via-gold-light to-primary opacity-60 blur-lg transition-opacity duration-500 group-hover:opacity-90 sm:rounded-2xl" style={{ animation: "pulse 2s ease-in-out infinite" }} />
              
              <button className="relative w-full overflow-hidden rounded-xl py-5 font-bold text-background shadow-2xl shadow-primary/25 transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-primary/40 sm:rounded-2xl sm:py-6 md:text-2xl">
                <div className="gradient-gold absolute inset-0" />
                
                {/* Shine effect */}
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                
                <span className="relative flex items-center justify-center gap-2 text-lg sm:gap-3 sm:text-xl md:text-2xl">
                  <Zap className="h-5 w-5 sm:h-6 sm:w-6" />
                  QUERO DESPERTAR AGORA
                  <Zap className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-col items-center justify-center gap-4 text-sm text-muted-foreground sm:flex-row sm:gap-6">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-emerald-500 sm:h-5 sm:w-5" />
                <span>Garantia de 7 dias</span>
              </div>
              <div className="hidden h-1 w-1 rounded-full bg-muted-foreground/50 sm:block" />
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
                <span>Acesso imediato</span>
              </div>
            </div>
          </div>
        </div>

        {/* Urgency text */}
        <div className={`mt-8 text-center transition-all duration-1000 delay-600 sm:mt-10 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}>
          <p className="text-sm text-muted-foreground sm:text-base">
            <span className="font-medium text-primary">Atenção:</span> Esta oferta pode ser encerrada a qualquer momento.
          </p>
        </div>

        {/* Guarantee badge */}
        <div className={`mt-10 flex justify-center transition-all duration-1000 delay-800 sm:mt-12 ${
          isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}>
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/15 to-emerald-600/15 blur-xl sm:rounded-2xl" />
            <div className="glass relative flex items-center gap-3 rounded-xl border border-emerald-500/25 px-5 py-4 sm:gap-4 sm:rounded-2xl sm:px-8 sm:py-5">
              <div className="gradient-gold flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full shadow-lg shadow-emerald-500/20 sm:h-14 sm:w-14" style={{ background: "linear-gradient(135deg, #10b981 0%, #059669 100%)" }}>
                <Shield className="h-6 w-6 text-white sm:h-7 sm:w-7" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-emerald-400 sm:text-base md:text-lg">Garantia Total de 7 Dias</p>
                <p className="max-w-[220px] text-xs text-muted-foreground sm:max-w-none sm:text-sm">
                  Se não sentir resultados, devolvemos 100% do seu investimento.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </section>
  )
}
