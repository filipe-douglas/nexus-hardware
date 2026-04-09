import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Timer, Tag } from 'lucide-react'

export const PromoBanner: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-3 gap-4">
        {/* Main promo */}
        <div className="md:col-span-2 relative overflow-hidden rounded border border-brand-orange/30 bg-surface-800 p-8 clip-corner-lg group hover:border-brand-orange/60 transition-all duration-300 hover:shadow-orange-sm">
          {/* BG effect */}
          <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
          <div className="absolute right-0 top-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono bg-brand-orange/20 text-brand-orange border border-brand-orange/30 px-2.5 py-1 rounded mb-4">
              <Zap size={10} fill="currentColor" /> OFERTA RELÂMPAGO
            </span>
            <h3 className="font-display text-4xl md:text-5xl text-white tracking-wide mb-2">
              ATÉ{' '}
              <span className="text-gradient-orange">30% OFF</span>
            </h3>
            <p className="text-zinc-400 mb-6 max-w-sm">
              Em placas de vídeo, processadores e memórias selecionadas. Aproveite enquanto durar o estoque.
            </p>
            <Link
              to="/ofertas"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-orange text-white rounded font-medium text-sm hover:bg-brand-orange-glow transition-colors shadow-orange-sm hover:shadow-orange-md clip-corner"
            >
              Ver Ofertas <ArrowRight size={15} />
            </Link>
          </div>

          {/* Corner decoration */}
          <div className="absolute bottom-4 right-6 text-brand-orange/10 font-display text-[120px] leading-none select-none pointer-events-none">
            %
          </div>
        </div>

        {/* Side banners */}
        <div className="flex flex-col gap-4">
          {/* Frete grátis */}
          <div className="flex-1 relative overflow-hidden rounded border border-surface-500 bg-surface-800 p-5 group hover:border-green-500/40 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-[40px] pointer-events-none" />
            <div className="relative z-10">
              <div className="w-9 h-9 flex items-center justify-center rounded bg-green-500/10 border border-green-500/20 text-green-400 mb-3">
                <Tag size={18} />
              </div>
              <h4 className="font-display text-xl text-white tracking-wide">FRETE GRÁTIS</h4>
              <p className="text-xs text-zinc-500 mt-1 mb-3">Em compras acima de R$ 299,00 para todo o Brasil.</p>
              <Link to="/catalogo" className="text-xs font-mono text-green-400 hover:text-green-300 flex items-center gap-1 transition-colors">
                Comprar agora <ArrowRight size={11} />
              </Link>
            </div>
          </div>

          {/* Parcelamento */}
          <div className="flex-1 relative overflow-hidden rounded border border-surface-500 bg-surface-800 p-5 group hover:border-blue-500/40 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-[40px] pointer-events-none" />
            <div className="relative z-10">
              <div className="w-9 h-9 flex items-center justify-center rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-3">
                <Timer size={18} />
              </div>
              <h4 className="font-display text-xl text-white tracking-wide">12X SEM JUROS</h4>
              <p className="text-xs text-zinc-500 mt-1 mb-3">No cartão de crédito nos principais bancos.</p>
              <Link to="/pagamento" className="text-xs font-mono text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors">
                Saiba mais <ArrowRight size={11} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
