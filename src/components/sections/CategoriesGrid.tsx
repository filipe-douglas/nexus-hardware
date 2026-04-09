import React from 'react'
import { Link } from 'react-router-dom'
import { Cpu, Monitor, HardDrive, MemoryStick, CircuitBoard, Wind, Bolt, Box, Gamepad2, ArrowRight } from 'lucide-react'
import { categories } from '../../data/products'

const icons: Record<string, React.ReactNode> = {
  gpu: <Monitor size={24} />,
  cpu: <Cpu size={24} />,
  memory: <MemoryStick size={24} />,
  storage: <HardDrive size={24} />,
  motherboard: <CircuitBoard size={24} />,
  cooler: <Wind size={24} />,
  psu: <Bolt size={24} />,
  case: <Box size={24} />,
  peripherals: <Gamepad2 size={24} />,
}

const colors = [
  'from-orange-500/10 to-transparent border-orange-500/20 hover:border-orange-500/50',
  'from-blue-500/10 to-transparent border-blue-500/20 hover:border-blue-500/50',
  'from-purple-500/10 to-transparent border-purple-500/20 hover:border-purple-500/50',
  'from-green-500/10 to-transparent border-green-500/20 hover:border-green-500/50',
  'from-red-500/10 to-transparent border-red-500/20 hover:border-red-500/50',
  'from-cyan-500/10 to-transparent border-cyan-500/20 hover:border-cyan-500/50',
  'from-yellow-500/10 to-transparent border-yellow-500/20 hover:border-yellow-500/50',
  'from-pink-500/10 to-transparent border-pink-500/20 hover:border-pink-500/50',
  'from-indigo-500/10 to-transparent border-indigo-500/20 hover:border-indigo-500/50',
]

const iconColors = [
  'text-orange-400',
  'text-blue-400',
  'text-purple-400',
  'text-green-400',
  'text-red-400',
  'text-cyan-400',
  'text-yellow-400',
  'text-pink-400',
  'text-indigo-400',
]

export const CategoriesGrid: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-14">
      {/* Section header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-mono text-brand-orange uppercase tracking-widest mb-1.5">
            // NAVEGUE POR
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-white tracking-wide">
            CATEGORIAS
          </h2>
        </div>
        <Link
          to="/catalogo"
          className="hidden sm:flex items-center gap-1.5 text-sm text-zinc-500 hover:text-brand-orange transition-colors font-mono"
        >
          Ver tudo <ArrowRight size={14} />
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-9 gap-3">
        {categories.map((cat, i) => (
          <Link
            key={cat.id}
            to={`/catalogo?categoria=${cat.id}`}
            className={`
              group relative flex flex-col items-center gap-3 p-4
              bg-gradient-to-b ${colors[i % colors.length]}
              bg-surface-800 border rounded
              transition-all duration-300
              hover:-translate-y-1 hover:shadow-card
              clip-corner
            `}
          >
            <div className={`${iconColors[i % iconColors.length]} group-hover:scale-110 transition-transform duration-300`}>
              {icons[cat.id]}
            </div>
            <div className="text-center">
              <p className="text-[11px] font-medium text-zinc-300 group-hover:text-white transition-colors leading-tight">
                {cat.name}
              </p>
              <p className="text-[9px] font-mono text-zinc-600 mt-0.5">{cat.count} itens</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
