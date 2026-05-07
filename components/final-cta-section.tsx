"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles } from "lucide-react"

export function FinalCtaSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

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
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-background px-5 py-20 sm:px-8 sm:py-28 md:py-32"
    >
      {/* Cinematic Background */}
      <div className="pointer-events-none absolute inset-0">
        {/* Deep gradient layers */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-black" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />
        
        {/* Central light source */}
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl sm:h-[700px] sm:w-[700px]" />
        
        {/* Animated orbs */}
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl sm:h-96 sm:w-96" style={{ animation: "pulse 6s ease-in-out infinite" }} />
        <div className="absolute bottom-1/4 right-1/4 h-56 w-56 rounded-full bg-primary/5 blur-3xl sm:h-80 sm:w-80" style={{ animation: "pulse 8s ease-in-out infinite 1s" }} />
        <div className="absolute right-1/3 top-1/2 h-48 w-48 rounded-full bg-primary/4 blur-3xl sm:h-64 sm:w-64" style={{ animation: "pulse 10s ease-in-out infinite 2s" }} />
        
        {/* Stars */}
        {mounted && [...Array(40)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute h-0.5 w-0.5 rounded-full bg-white/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
        
        {/* Light rays */}
        <div className="absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2">
          {[...Array(6)].map((_, i) => (
            <div
              key={`ray-${i}`}
              className="absolute left-1/2 top-1/2 h-[40vh] w-px origin-bottom bg-gradient-to-t from-primary/10 to-transparent sm:h-[50vh]"
              style={{
                transform: `translate(-50%, -100%) rotate(${i * 60}deg)`,
                opacity: 0.25,
              }}
            />
          ))}
        </div>
        
        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.75)_100%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Decorative line */}
        <div className={`mx-auto mb-8 h-px w-16 bg-gradient-to-r from-transparent via-primary to-transparent transition-all duration-1000 sm:mb-10 sm:w-24 ${
          isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
        }`} />

        {/* Main Title */}
        <h2 className={`mb-4 font-serif text-2xl font-bold text-foreground transition-all duration-1000 delay-200 sm:mb-6 sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <span className="block text-balance">Talvez este seja o</span>
          <span className="gradient-gold-text text-glow-strong mt-1 block sm:mt-2">
            sinal que você estava esperando.
          </span>
        </h2>

        {/* Subtitle */}
        <p className={`mx-auto mb-10 max-w-lg text-base text-muted-foreground transition-all duration-1000 delay-400 sm:mb-14 sm:text-lg md:text-xl lg:text-2xl ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          Seu despertar começa com uma{" "}
          <span className="font-medium text-primary">única decisão</span>.
        </p>

        {/* CTA Button */}
        <div className={`relative inline-block transition-all duration-1000 delay-600 ${
          isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
        }`}>
          {/* Outer glow rings */}
          <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-primary/25 via-primary/35 to-primary/25 blur-2xl sm:-inset-4" style={{ animation: "pulse 2.5s ease-in-out infinite" }} />
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-primary/20 via-primary/30 to-primary/20 blur-xl sm:-inset-2" style={{ animation: "pulse 2s ease-in-out infinite 0.5s" }} />
          
          {/* Button */}
          <button className="group relative overflow-hidden rounded-full px-8 py-5 font-serif text-lg font-bold text-background shadow-[0_0_40px_rgba(180,140,60,0.4)] transition-all duration-500 hover:scale-105 hover:shadow-[0_0_60px_rgba(180,140,60,0.5)] active:scale-100 sm:px-12 sm:py-6 sm:text-xl md:px-16 md:py-7 md:text-2xl">
            <div className="gradient-gold absolute inset-0" />
            
            {/* Shine effect */}
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
            
            {/* Inner glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            
            {/* Content */}
            <span className="relative flex items-center gap-2 sm:gap-3">
              <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" style={{ animation: "pulse 1.5s ease-in-out infinite" }} />
              DESPERTAR AGORA
              <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" style={{ animation: "pulse 1.5s ease-in-out infinite 0.5s" }} />
            </span>
          </button>
        </div>

        {/* Trust text */}
        <p className={`mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground transition-all duration-1000 delay-800 sm:mt-8 sm:text-base ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 sm:h-2 sm:w-2" style={{ animation: "pulse 2s ease-in-out infinite" }} />
          Acesso imediato
          <span className="text-primary/40">•</span>
          Garantia de 7 dias
        </p>

        {/* Decorative bottom line */}
        <div className={`mx-auto mt-12 h-px w-24 bg-gradient-to-r from-transparent via-primary/40 to-transparent transition-all duration-1000 delay-1000 sm:mt-14 sm:w-32 ${
          isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
        }`} />

        {/* Final mystical message */}
        <p className={`mx-auto mt-6 max-w-sm text-xs italic text-muted-foreground/60 transition-all duration-1000 delay-1200 sm:mt-8 sm:max-w-md sm:text-sm ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}>
          &quot;Alguns caminhos só se revelam para aqueles que têm coragem de dar o primeiro passo.&quot;
        </p>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent sm:h-32" />

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.4); }
        }
      `}</style>
    </section>
  )
}
