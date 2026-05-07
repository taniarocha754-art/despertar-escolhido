"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Marina Santos",
    location: "São Paulo, SP",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Eu vivia em piloto automático, sem entender por que nada fazia sentido. Depois de iniciar o despertar, senti uma clareza que nunca tinha experimentado. É como se um véu tivesse sido retirado dos meus olhos."
  },
  {
    id: 2,
    name: "Carlos Eduardo",
    location: "Rio de Janeiro, RJ",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "A ansiedade que me consumia há anos simplesmente começou a diminuir. Em 3 semanas eu já sentia uma paz que achei que nunca mais teria. Minha família notou a diferença antes mesmo de eu contar."
  },
  {
    id: 3,
    name: "Fernanda Lima",
    location: "Belo Horizonte, MG",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Eu chorei muito nas primeiras práticas. Anos de emoções bloqueadas começaram a sair. Foi libertador. Hoje acordo com energia, com vontade de viver."
  },
  {
    id: 4,
    name: "Ricardo Mendes",
    location: "Curitiba, PR",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Sempre fui cético, mas algo me fez tentar. Em 21 dias, minha percepção sobre a vida mudou completamente. Encontrei uma serenidade que não sabia que existia."
  },
  {
    id: 5,
    name: "Ana Beatriz",
    location: "Salvador, BA",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "A transformação espiritual que experimentei foi profunda. Sinto que finalmente me reconectei com quem eu realmente sou. As sincronicidades começaram a acontecer."
  },
  {
    id: 6,
    name: "Pedro Augusto",
    location: "Brasília, DF",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Minha energia mudou completamente. As pessoas ao meu redor comentam que estou diferente, mais leve, mais presente. Meus relacionamentos melhoraram."
  }
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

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

  useEffect(() => {
    if (!isPaused && isVisible) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length)
      }, 5000)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isPaused, isVisible])

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-background px-5 py-20 sm:px-8 sm:py-28 md:py-32"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl sm:h-96 sm:w-96" style={{ animation: "pulse 6s ease-in-out infinite" }} />
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-primary/4 blur-3xl sm:h-80 sm:w-80" style={{ animation: "pulse 8s ease-in-out infinite 1s" }} />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/3 blur-3xl sm:h-[600px] sm:w-[600px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Header */}
        <div className={`mb-10 text-center transition-all duration-1000 sm:mb-12 md:mb-14 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 sm:mb-6">
            <Quote className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium tracking-wide text-primary sm:text-sm">Depoimentos Reais</span>
          </div>
          
          <h2 className="mb-4 font-serif text-2xl font-bold text-foreground sm:mb-5 sm:text-3xl md:text-4xl lg:text-5xl">
            RELATOS DE{" "}
            <span className="gradient-gold-text">TRANSFORMAÇÃO</span>
          </h2>
          
          <p className="mx-auto max-w-xl text-base text-muted-foreground sm:text-lg md:text-xl">
            Pessoas comuns começaram a enxergar mudanças profundas após iniciar o despertar.
          </p>
        </div>

        {/* Carousel */}
        <div
          className={`relative transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            className="absolute -left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-primary/25 bg-background/80 text-primary backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-primary/40 hover:bg-primary/10 sm:-left-4 sm:h-12 sm:w-12 md:-left-6"
            aria-label="Depoimento anterior"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
          
          <button
            onClick={goToNext}
            className="absolute -right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-primary/25 bg-background/80 text-primary backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-primary/40 hover:bg-primary/10 sm:-right-4 sm:h-12 sm:w-12 md:-right-6"
            aria-label="Próximo depoimento"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          {/* Card */}
          <div className="px-8 sm:px-12 md:px-16">
            <div className="glass-strong relative overflow-hidden rounded-2xl border border-primary/15 p-5 shadow-[0_0_40px_rgba(180,140,60,0.08)] sm:rounded-3xl sm:p-8 md:p-10">
              {/* Glow Effect */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/8 via-transparent to-primary/4 sm:rounded-3xl" />
              
              {/* Quote Icon */}
              <div className="gradient-gold absolute -left-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full shadow-lg shadow-primary/25 sm:-left-3 sm:-top-3 sm:h-11 sm:w-11">
                <Quote className="h-4 w-4 text-background sm:h-5 sm:w-5" />
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Avatar and Info */}
                <div className="mb-5 flex items-center gap-4 sm:mb-6">
                  <div className="relative">
                    <div className="h-14 w-14 overflow-hidden rounded-full ring-2 ring-primary/40 ring-offset-2 ring-offset-background sm:h-16 sm:w-16">
                      <img
                        src={testimonials[currentIndex].avatar}
                        alt={testimonials[currentIndex].name}
                        className="h-full w-full object-cover"
                        crossOrigin="anonymous"
                      />
                    </div>
                    <div className="gradient-gold absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full sm:h-6 sm:w-6">
                      <svg className="h-3 w-3 text-background sm:h-3.5 sm:w-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-base font-semibold text-foreground sm:text-lg">{testimonials[currentIndex].name}</h4>
                    <p className="text-xs text-muted-foreground sm:text-sm">{testimonials[currentIndex].location}</p>
                    <div className="mt-1 flex gap-0.5">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary sm:h-4 sm:w-4" />
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Testimonial Text */}
                <p className="min-h-[80px] text-base leading-relaxed text-foreground/90 sm:min-h-[96px] sm:text-lg md:text-xl">
                  &ldquo;{testimonials[currentIndex].text}&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="mt-6 flex justify-center gap-2 sm:mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "gradient-gold w-6 sm:w-8"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Ir para depoimento ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`mt-10 text-center transition-all duration-1000 delay-500 sm:mt-12 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <p className="mb-1 text-base text-muted-foreground sm:text-lg">
            Centenas de pessoas já iniciaram sua jornada de transformação
          </p>
          <p className="font-medium text-primary">
            Você pode ser o próximo.
          </p>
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
