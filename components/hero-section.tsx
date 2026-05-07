"use client"

import { useEffect, useState } from "react"
import { Particles } from "./particles"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-background">
      {/* Layered Background */}
      <div className="absolute inset-0 z-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#030305] via-[#070709] to-[#0a0a0f]" />
        
        {/* Nebula effect */}
        <div 
          className="absolute left-1/2 top-1/3 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 opacity-30 md:h-[900px] md:w-[1200px]"
          style={{
            background: "radial-gradient(ellipse, rgba(180,140,60,0.15) 0%, rgba(120,90,40,0.05) 40%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        
        {/* Top ambient light */}
        <div 
          className="absolute left-1/2 top-0 h-[300px] w-[500px] -translate-x-1/2 opacity-40 md:h-[400px] md:w-[700px]"
          style={{
            background: "radial-gradient(ellipse at center, rgba(180,140,60,0.25) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />

        {/* Subtle stars */}
        <div className="absolute inset-0">
          {mounted && [...Array(40)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/80"
              style={{
                width: `${Math.random() * 2 + 1}px`,
                height: `${Math.random() * 2 + 1}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.4 + 0.1,
                animation: `twinkle ${Math.random() * 4 + 3}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Particles */}
      <Particles />

      {/* Content */}
      <div className="relative z-20 flex min-h-[100dvh] flex-col items-center justify-center px-5 py-20 sm:px-8">
        {/* Decorative top element */}
        <div 
          className={`mb-6 transition-all duration-1000 ease-out sm:mb-8 ${
            mounted ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary/60 sm:w-12" />
            <div className="h-1.5 w-1.5 rounded-full bg-primary/80" />
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary/60 sm:w-12" />
          </div>
        </div>

        {/* Main headline */}
        <h1 
          className={`max-w-[90%] text-center font-serif text-[1.75rem] font-semibold uppercase leading-[1.2] tracking-[0.12em] text-foreground transition-all duration-1000 delay-150 ease-out sm:max-w-3xl sm:text-4xl sm:tracking-[0.15em] md:text-5xl lg:max-w-4xl lg:text-6xl ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="text-glow text-balance">
            Você não chegou aqui por acaso.
          </span>
        </h1>

        {/* Decorative line */}
        <div 
          className={`my-6 h-px w-20 bg-gradient-to-r from-transparent via-primary/70 to-transparent transition-all duration-1000 delay-300 ease-out sm:my-8 sm:w-32 md:w-40 ${
            mounted ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
          }`}
        />

        {/* Subheadline */}
        <p 
          className={`max-w-[85%] text-center text-base leading-relaxed text-muted-foreground transition-all duration-1000 delay-400 ease-out sm:max-w-xl sm:text-lg md:max-w-2xl md:text-xl ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="text-pretty">
            Talvez você seja um dos escolhidos… mas sua mente ainda está presa nos mesmos ciclos.
          </span>
        </p>

        {/* CTA Button */}
        <div 
          className={`mt-10 transition-all duration-1000 delay-500 ease-out sm:mt-12 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <button className="group relative overflow-hidden rounded-sm border border-primary/40 bg-transparent px-7 py-4 font-serif text-sm uppercase tracking-[0.2em] text-primary transition-all duration-500 hover:border-primary/70 hover:text-gold-light sm:px-10 sm:py-5 sm:text-base">
            {/* Hover glow */}
            <span className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            
            {/* External glow */}
            <span 
              className="absolute -inset-2 -z-20 rounded-sm opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "radial-gradient(circle, rgba(180,140,60,0.25) 0%, transparent 70%)" }}
            />
            
            <span className="relative z-10">Quero Despertar Agora</span>
          </button>
        </div>

        {/* Bottom ornament */}
        <div 
          className={`mt-12 transition-all duration-1000 delay-700 ease-out sm:mt-16 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 opacity-50">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50 sm:w-24" />
              <div className="h-1 w-1 rotate-45 border border-primary/60" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50 sm:w-24" />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div 
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ease-out sm:bottom-12 ${
            mounted ? "translate-y-0 opacity-60" : "translate-y-4 opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Deslize</span>
            <ChevronDown className="h-4 w-4 animate-bounce text-primary/60" />
          </div>
        </div>
      </div>

      {/* Vignette */}
      <div 
        className="pointer-events-none absolute inset-0 z-30"
        style={{ background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.7) 100%)" }}
      />

      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.3); }
        }
      `}</style>
    </section>
  )
}
