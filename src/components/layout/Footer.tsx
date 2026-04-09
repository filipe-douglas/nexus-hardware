import React from 'react'
import { Link } from 'react-router-dom'
import {
  Zap, Mail, Phone, MapPin, Instagram, Youtube, Twitch,
  Shield, CreditCard, Truck, Headphones, ArrowRight,
} from 'lucide-react'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-900 border-t border-surface-500 mt-20">
      {/* Trust bar */}
      <div className="border-b border-surface-700">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Truck size={20} />, title: 'Frete Grátis', sub: 'Acima de R$ 299' },
            { icon: <CreditCard size={20} />, title: '12x Sem Juros', sub: 'Nos principais cartões' },
            { icon: <Shield size={20} />, title: 'Compra Segura', sub: 'SSL 256-bit' },
            { icon: <Headphones size={20} />, title: 'Suporte 24/7', sub: 'Chat e telefone' },
          ].map(item => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded bg-brand-orange/10 border border-brand-orange/20 text-brand-orange">
                {item.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-300">{item.title}</p>
                <p className="text-xs text-zinc-600">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute inset-0 bg-brand-orange rounded rotate-45" />
              <Zap size={16} className="relative z-10 text-white" fill="white" />
            </div>
            <div className="leading-none">
              <span className="font-display text-2xl tracking-widest text-white">NEXUS</span>
              <span className="block text-[8px] font-mono text-zinc-500 tracking-[0.3em]">Hardware Store</span>
            </div>
          </Link>
          <p className="text-sm text-zinc-500 leading-relaxed">
            Sua loja especialista em hardware, componentes e periféricos para PC. Performance sem compromisso.
          </p>
          <div className="flex items-center gap-2">
            {[
              { icon: <Instagram size={16} />, href: '#' },
              { icon: <Youtube size={16} />, href: '#' },
              { icon: <Twitch size={16} />, href: '#' },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                className="w-8 h-8 flex items-center justify-center rounded bg-surface-700 border border-surface-500 text-zinc-500 hover:text-brand-orange hover:border-brand-orange/40 transition-all"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-4">Categorias</h3>
          <ul className="space-y-2">
            {[
              ['Placas de Vídeo', '/catalogo?categoria=gpu'],
              ['Processadores', '/catalogo?categoria=cpu'],
              ['Memória RAM', '/catalogo?categoria=memory'],
              ['Armazenamento', '/catalogo?categoria=storage'],
              ['Placas-Mãe', '/catalogo?categoria=motherboard'],
              ['Coolers', '/catalogo?categoria=cooler'],
              ['Gabinetes', '/catalogo?categoria=case'],
              ['Periféricos', '/catalogo?categoria=peripherals'],
            ].map(([label, href]) => (
              <li key={label}>
                <Link
                  to={href}
                  className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-brand-orange transition-colors group"
                >
                  <ArrowRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-3 group-hover:ml-0 text-brand-orange" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-4">Informações</h3>
          <ul className="space-y-2">
            {[
              ['Quem Somos', '/sobre'],
              ['Política de Trocas', '/trocas'],
              ['Garantia', '/garantia'],
              ['Formas de Pagamento', '/pagamento'],
              ['Rastrear Pedido', '/rastreio'],
              ['Perguntas Frequentes', '/faq'],
              ['Blog', '/blog'],
              ['Trabalhe Conosco', '/careers'],
            ].map(([label, href]) => (
              <li key={label}>
                <Link
                  to={href}
                  className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-brand-orange transition-colors group"
                >
                  <ArrowRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-3 group-hover:ml-0 text-brand-orange" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + Newsletter */}
        <div className="space-y-5">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-4">Contato</h3>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2.5 text-sm text-zinc-500">
                <Phone size={14} className="text-brand-orange flex-shrink-0" />
                (11) 4002-8922
              </li>
              <li className="flex items-center gap-2.5 text-sm text-zinc-500">
                <Mail size={14} className="text-brand-orange flex-shrink-0" />
                suporte@nexushardware.com
              </li>
              <li className="flex items-start gap-2.5 text-sm text-zinc-500">
                <MapPin size={14} className="text-brand-orange flex-shrink-0 mt-0.5" />
                <span>Av. Paulista, 1000<br />São Paulo, SP</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">Newsletter</h3>
            <p className="text-xs text-zinc-600 mb-2.5">Receba ofertas exclusivas e lançamentos.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="seu@email.com"
                className="flex-1 bg-surface-700 border border-surface-400 rounded text-xs px-3 py-2 text-zinc-300 placeholder-zinc-600 focus:outline-none focus:border-brand-orange/50 transition-colors min-w-0"
              />
              <button className="px-3 py-2 rounded bg-brand-orange hover:bg-brand-orange-glow transition-colors flex-shrink-0">
                <ArrowRight size={14} className="text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-surface-700">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
            <p className="text-xs text-zinc-600">
              © {new Date().getFullYear()} NEXUS Hardware Store. Todos os direitos reservados.
            </p>
            <span className="hidden sm:block text-zinc-700">·</span>
            <p className="text-xs text-zinc-600">
              CNPJ: 00.000.000/0001-00
            </p>
          </div>

          {/* Payment methods */}
          <div className="flex items-center gap-2">
            {['VISA', 'MC', 'PIX', 'BOLETO', 'AMEX'].map(method => (
              <span
                key={method}
                className="text-[9px] font-mono px-1.5 py-0.5 bg-surface-700 border border-surface-500 text-zinc-500 rounded"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        {/* Dev credit */}
        <div className="border-t border-surface-800 py-3 text-center">
          <p className="text-[11px] font-mono text-zinc-700">
            Development by{' '}
            <span className="text-brand-orange/60 hover:text-brand-orange transition-colors cursor-default tracking-wider">
              Azalea
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
