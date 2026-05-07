"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Sparkles } from "lucide-react"

const signs = [
  "Você sente que não pertence a este mundo",
  "Sua mente nunca consegue descansar",
  "Você percebe a energia das pessoas facilmente",
  "Já passou por ciclos difíceis inexplicáveis",
  "Existe uma sensação constante de vazio",
  "Você sente um chamado interior muito forte",
]

export function SignsSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true)
            signs.forEach((_, index) => {
              setTimeout(() => {
                setVisibleItems((prev) => [...prev, index])
              }, index * 250)
            })
          }
        })
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [hasAnimated])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-background px-5 py-20 sm:px-8 sm:py-28 md:py-32"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(180,140,60,0.05)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(180,140,60,0.04)_0%,transparent_40%)]" />
      
      {/* Floating Orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl sm:h-96 sm:w-96" style={{ animation: "pulse 8s ease-in-out infinite" }} />
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-primary/4 blur-3xl sm:h-80 sm:w-80" style={{ animation: "pulse 10s ease-in-out infinite 1s" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-12 text-center sm:mb-14 md:mb-16">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 backdrop-blur-sm sm:mb-8">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium uppercase tracking-wider text-primary sm:text-sm">
              Reconheça os Sinais
            </span>
          </div>
          
          <h2 className="mx-auto max-w-[95%] font-serif text-2xl font-semibold leading-tight text-foreground sm:max-w-none sm:text-3xl md:text-4xl lg:text-5xl">
            <span className="text-balance">
              Os Sinais de Que Você{" "}
              <span className="gradient-gold-text">Pode Ser Um Escolhido</span>
            </span>
          </h2>
          
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:mt-5 sm:text-lg md:text-xl">
            Algumas pessoas sentem desde cedo que nasceram para algo maior.
          </p>
        </div>

        {/* Checklist */}
        <div className="space-y-3 sm:space-y-4">
          {signs.map((sign, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-xl transition-all duration-700 ease-out sm:rounded-2xl ${
                visibleItems.includes(index) 
                  ? "opacity-100 translate-x-0" 
                  : "opacity-0 -translate-x-6"
              }`}
            >
              {/* Background */}
              <div className="glass absolute inset-0" />
              <div className="absolute inset-0 border border-white/[0.06] rounded-xl sm:rounded-2xl" />
              
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/8 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              {/* Content */}
              <div className="relative flex items-center gap-4 p-4 sm:gap-5 sm:p-5 md:p-6">
                {/* Checkbox */}
                <div className="relative flex-shrink-0">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-500 sm:h-11 sm:w-11 sm:rounded-xl ${
                    visibleItems.includes(index)
                      ? "border border-primary/40 bg-gradient-to-br from-primary/25 to-primary/10 shadow-[0_0_20px_rgba(180,140,60,0.2)]"
                      : "border border-white/10 bg-white/5"
                  }`}>
                    <Check 
                      className={`h-4 w-4 text-primary transition-all duration-500 delay-200 sm:h-5 sm:w-5 ${
                        visibleItems.includes(index) 
                          ? "opacity-100 scale-100" 
                          : "opacity-0 scale-50"
                      }`}
                      strokeWidth={3}
                    />
                  </div>
                </div>

                {/* Text */}
                <p className="text-sm font-medium leading-relaxed text-foreground/90 sm:text-base md:text-lg">
                  {sign}
                </p>

                {/* Progress line */}
                <div className={`absolute bottom-0 left-0 h-px bg-gradient-to-r from-primary/50 to-transparent transition-all duration-1000 delay-300 ${
                  visibleItems.includes(index) ? "w-full" : "w-0"
                }`} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className={`mt-12 text-center transition-all duration-1000 delay-[1800ms] sm:mt-14 md:mt-16 ${
          visibleItems.length === signs.length 
            ? "opacity-100 translate-y-0" 
            : "opacity-0 translate-y-4"
        }`}>
          <p className="text-base italic text-muted-foreground sm:text-lg md:text-xl">
            Se você se identificou com{" "}
            <span className="font-semibold text-primary">3 ou mais sinais</span>,
            continue lendo...
          </p>
        </div>
      </div>

      {/* Bottom Vignette */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent sm:h-32" />
      
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
      `}</style>
    </section>
  )
}
