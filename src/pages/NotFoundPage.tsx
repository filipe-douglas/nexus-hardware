import React from 'react'
import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'
import { Button } from '../components/ui/Button'

export const NotFoundPage: React.FC = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
    <div className="relative mb-6">
      <p className="font-display text-[120px] md:text-[180px] leading-none text-surface-700 select-none">
        404
      </p>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-brand-orange/10 border border-brand-orange/30 flex items-center justify-center shadow-orange-md">
          <Zap size={28} className="text-brand-orange" />
        </div>
      </div>
    </div>
    <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-3">// ERRO 404</p>
    <h1 className="font-display text-3xl text-white tracking-wide mb-3">PÁGINA NÃO ENCONTRADA</h1>
    <p className="text-zinc-500 mb-8 max-w-sm">
      A página que você está procurando não existe ou foi movida.
    </p>
    <div className="flex gap-3">
      <Link to="/">
        <Button variant="primary">Ir para Home</Button>
      </Link>
      <Link to="/catalogo">
        <Button variant="secondary">Ver Catálogo</Button>
      </Link>
    </div>
  </div>
)
