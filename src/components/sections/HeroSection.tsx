import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '../ui/Button'

const slides = [
  {
    tag: '// GERAÇÃO ADA LOVELACE',
    headline: 'RTX 4090',
    sub: 'GAMING X TRIO',
    desc: 'O poder bruto de 24GB GDDR6X. Domine qualquer resolução.',
    cta: 'Ver Placa de Vídeo',
    href: '/catalogo?categoria=gpu',
    accent: '#FF6B00',
    stat1: { label: 'VRAM', value: '24GB' },
    stat2: { label: 'BOOST', value: '2.6GHz' },
    stat3: { label: 'TDP', value: '450W' },
  },
  {
    tag: '// ARQUITETURA ZEN 4 + 3D V-CACHE',
    headline: 'RYZEN 9',
    sub: '7950X3D',
    desc: '128MB de cache 3D. O processador definitivo para gaming e workstation.',
    cta: 'Ver Processadores',
    href: '/catalogo?categoria=cpu',
    accent: '#E84B4B',
    stat1: { label: 'NÚCLEOS', value: '16C/32T' },
    stat2: { label: 'BOOST', value: '5.7GHz' },
    stat3: { label: 'CACHE', value: '128MB' },
  },
  {
    tag: '// VELOCIDADE MÁXIMA PCIE 4.0',
    headline: 'SAMSUNG',
    sub: '990 PRO 2TB',
    desc: '7.450 MB/s de leitura sequencial. Zero latência, máxima produtividade.',
    cta: 'Ver Armazenamento',
    href: '/catalogo?categoria=storage',
    accent: '#4B9EE8',
    stat1: { label: 'LEITURA', value: '7.450MB/s' },
    stat2: { label: 'ESCRITA', value: '6.900MB/s' },
    stat3: { label: 'TBW', value: '1200TB' },
  },
]

export const HeroSection: React.FC = () => {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  const goto = (idx: number) => {
    if (animating) return
    setAnimating(true)
    setCurrent(idx)
    setTimeout(() => setAnimating(false), 500)
  }

  useEffect(() => {
    const t = setInterval(() => {
      goto((current + 1) % slides.length)
    }, 6000)
    return () => clearInterval(t)
  }, [current])

  const slide = slides[current]

  return (
    <section className="relative overflow-hidden bg-surface-900 border-b border-surface-600">
      {/* BG grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid scan-line opacity-50" />

      {/* Hero gradient */}
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Slide accent glow */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[160px] opacity-10 transition-all duration-1000 pointer-events-none"
        style={{ background: slide.accent }}
      />

      <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className={`space-y-6 transition-all duration-500 ${animating ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'}`}>
            {/* Tag */}
            <div className="flex items-center gap-2">
              <div className="w-1 h-4 bg-brand-orange rounded-full" />
              <span className="text-xs font-mono text-brand-orange tracking-wider uppercase">
                {slide.tag}
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="font-display text-6xl md:text-7xl lg:text-8xl text-white leading-none tracking-wider glow-orange">
                {slide.headline}
              </h1>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-gradient-orange leading-none tracking-widest mt-1">
                {slide.sub}
              </h2>
            </div>

            <p className="text-zinc-400 max-w-md leading-relaxed">
              {slide.desc}
            </p>

            {/* Stats */}
            <div className="flex items-center gap-4">
              {[slide.stat1, slide.stat2, slide.stat3].map(stat => (
                <div key={stat.label} className="text-center px-4 py-2.5 rounded bg-surface-700/80 border border-surface-500 backdrop-blur-sm clip-corner">
                  <p className="font-display text-xl text-white">{stat.value}</p>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-3 pt-2">
              <Link to={slide.href}>
                <Button variant="primary" size="lg">
                  {slide.cta} <ArrowRight size={16} />
                </Button>
              </Link>
              <Link to="/catalogo">
                <Button variant="secondary" size="lg">
                  Ver Catálogo
                </Button>
              </Link>
            </div>
          </div>

          {/* Right: visual block */}
          <div className={`hidden lg:flex items-center justify-center transition-all duration-500 ${animating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
            <div className="relative w-80 h-80">
              {/* Rings */}
              <div className="absolute inset-0 rounded-full border border-brand-orange/10 animate-spin" style={{ animationDuration: '20s' }} />
              <div className="absolute inset-4 rounded-full border border-brand-orange/15 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
              <div className="absolute inset-8 rounded-full border border-brand-orange/20" />

              {/* Center */}
              <div className="absolute inset-12 flex items-center justify-center">
                <div className="relative w-full h-full rounded-full bg-brand-orange/10 border border-brand-orange/30 flex items-center justify-center shadow-orange-lg animate-pulse-orange">
                  <Zap size={56} className="text-brand-orange" fill="rgba(255,107,0,0.3)" />
                </div>
              </div>

              {/* Corner labels */}
              {[
                { pos: 'top-4 right-4', text: 'PCIe 5.0' },
                { pos: 'top-4 left-4', text: 'DDR5' },
                { pos: 'bottom-4 right-4', text: 'NVMe Gen4' },
                { pos: 'bottom-4 left-4', text: 'USB 4.0' },
              ].map(item => (
                <div
                  key={item.text}
                  className={`absolute ${item.pos} text-[10px] font-mono text-zinc-600 border border-surface-500 px-2 py-1 rounded bg-surface-800/80`}
                >
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Slider controls */}
        <div className="flex items-center gap-3 mt-10">
          <button
            onClick={() => goto((current - 1 + slides.length) % slides.length)}
            className="p-2 rounded border border-surface-500 text-zinc-500 hover:text-brand-orange hover:border-brand-orange/40 transition-all"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex items-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goto(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === current
                    ? 'w-8 h-1.5 bg-brand-orange'
                    : 'w-1.5 h-1.5 bg-surface-500 hover:bg-zinc-500'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => goto((current + 1) % slides.length)}
            className="p-2 rounded border border-surface-500 text-zinc-500 hover:text-brand-orange hover:border-brand-orange/40 transition-all"
          >
            <ChevronRight size={16} />
          </button>
          <span className="ml-2 font-mono text-[10px] text-zinc-600">
            {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  )
}
