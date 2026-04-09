import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, CreditCard, Barcode, QrCode, Shield, CheckCircle } from 'lucide-react'
import { CartItem } from '../types'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

interface CheckoutPageProps {
  items: CartItem[]
  total: number
  onClearCart: () => void
}

type PaymentMethod = 'credit' | 'pix' | 'boleto'
type Step = 'info' | 'payment' | 'success'

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ items, total, onClearCart }) => {
  const [step, setStep] = useState<Step>('info')
  const [payMethod, setPayMethod] = useState<PaymentMethod>('credit')

  const shipping = total >= 299 ? 0 : 29.9
  const finalTotal = total + shipping

  if (step === 'success') {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={32} className="text-green-400" />
        </div>
        <p className="text-xs font-mono text-green-400 uppercase tracking-widest mb-2">PEDIDO CONFIRMADO</p>
        <h1 className="font-display text-4xl text-white tracking-wide mb-3">PEDIDO REALIZADO!</h1>
        <p className="text-zinc-400 mb-2">Obrigado pela compra. Você receberá um e-mail com os detalhes.</p>
        <p className="text-xs font-mono text-zinc-600 mb-8">Pedido #NX-{Math.floor(Math.random() * 90000) + 10000}</p>
        <Link to="/">
          <Button variant="primary" size="lg">Voltar à Loja</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs font-mono text-zinc-600 mb-8">
        <Link to="/" className="hover:text-brand-orange transition-colors">Home</Link>
        <ChevronRight size={11} />
        <span className="text-zinc-400">Checkout</span>
      </nav>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Steps indicator */}
          <div className="flex items-center gap-3 p-4 bg-surface-800 rounded border border-surface-500">
            {(['info', 'payment'] as const).map((s, i) => (
              <React.Fragment key={s}>
                {i > 0 && <ChevronRight size={13} className="text-zinc-600" />}
                <button
                  onClick={() => s === 'payment' && step === 'payment' ? setStep('info') : undefined}
                  className={`flex items-center gap-2 text-sm font-medium transition-colors ${step === s ? 'text-brand-orange' : i < (['info', 'payment'] as const).indexOf(step) ? 'text-zinc-400' : 'text-zinc-600'}`}
                >
                  <span className={`w-5 h-5 rounded-full text-[10px] font-mono flex items-center justify-center ${step === s ? 'bg-brand-orange text-white' : 'bg-surface-600 text-zinc-500'}`}>
                    {i + 1}
                  </span>
                  {s === 'info' ? 'Dados Pessoais' : 'Pagamento'}
                </button>
              </React.Fragment>
            ))}
          </div>

          {step === 'info' && (
            <div className="space-y-4 bg-surface-800 rounded border border-surface-500 p-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-4">Dados de Entrega</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Nome" placeholder="João" />
                <Input label="Sobrenome" placeholder="Silva" />
              </div>
              <Input label="E-mail" placeholder="joao@email.com" type="email" />
              <Input label="CPF" placeholder="000.000.000-00" />
              <Input label="Telefone" placeholder="(11) 99999-9999" />
              <Input label="CEP" placeholder="00000-000" />
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <Input label="Endereço" placeholder="Rua das Flores" />
                </div>
                <Input label="Número" placeholder="123" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Complemento" placeholder="Apto 4B" />
                <Input label="Bairro" placeholder="Centro" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Cidade" placeholder="São Paulo" />
                <Input label="Estado" placeholder="SP" />
              </div>
              <Button variant="primary" fullWidth size="lg" onClick={() => setStep('payment')}>
                Continuar para Pagamento <ChevronRight size={16} />
              </Button>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-4 bg-surface-800 rounded border border-surface-500 p-6">
              <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-4">Forma de Pagamento</h2>

              {/* Payment methods */}
              <div className="grid grid-cols-3 gap-3">
                {([
                  { id: 'credit', icon: <CreditCard size={18} />, label: 'Cartão de Crédito' },
                  { id: 'pix', icon: <QrCode size={18} />, label: 'PIX' },
                  { id: 'boleto', icon: <Barcode size={18} />, label: 'Boleto' },
                ] as const).map(m => (
                  <button
                    key={m.id}
                    onClick={() => setPayMethod(m.id)}
                    className={`
                      flex flex-col items-center gap-2 p-3 rounded border transition-all text-center
                      ${payMethod === m.id
                        ? 'border-brand-orange/50 bg-brand-orange/10 text-brand-orange'
                        : 'border-surface-400 text-zinc-500 hover:border-surface-300 hover:text-zinc-300'}
                    `}
                  >
                    {m.icon}
                    <span className="text-xs font-medium">{m.label}</span>
                  </button>
                ))}
              </div>

              {payMethod === 'credit' && (
                <div className="space-y-4 pt-2">
                  <Input label="Número do Cartão" placeholder="0000 0000 0000 0000" />
                  <Input label="Nome no Cartão" placeholder="JOÃO S SILVA" />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Validade" placeholder="MM/AA" />
                    <Input label="CVV" placeholder="123" />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">Parcelas</label>
                    <select className="w-full bg-surface-700 border border-surface-400 rounded text-sm px-3 py-2.5 text-zinc-300 focus:outline-none focus:border-brand-orange/50">
                      {[1,2,3,4,5,6,8,10,12].map(n => (
                        <option key={n} value={n}>
                          {n}x de R$ {(finalTotal / n).toLocaleString('pt-BR', { minimumFractionDigits: 2 })} {n === 1 ? '' : 'sem juros'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {payMethod === 'pix' && (
                <div className="flex flex-col items-center gap-3 p-6 bg-surface-700 rounded border border-surface-500">
                  <div className="w-32 h-32 bg-white rounded flex items-center justify-center">
                    <QrCode size={96} className="text-surface-900" />
                  </div>
                  <p className="text-sm text-zinc-400 text-center">QR Code válido por 30 minutos</p>
                  <p className="text-brand-orange font-display text-2xl">
                    R$ {finalTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              )}

              {payMethod === 'boleto' && (
                <div className="p-4 bg-surface-700 rounded border border-surface-500 space-y-2">
                  <p className="text-sm text-zinc-400">Boleto bancário com vencimento em 3 dias úteis.</p>
                  <p className="text-xs text-zinc-500">O pedido será processado após confirmação do pagamento.</p>
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-zinc-500 border-t border-surface-600 pt-4">
                <Shield size={13} className="text-brand-orange" />
                Pagamento seguro com criptografia SSL de 256-bit
              </div>

              <Button
                variant="primary"
                fullWidth
                size="lg"
                onClick={() => { onClearCart(); setStep('success') }}
              >
                Confirmar Pedido · R$ {finalTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </Button>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="space-y-4">
          <div className="bg-surface-800 rounded border border-surface-500 overflow-hidden sticky top-24">
            <div className="px-5 py-4 border-b border-surface-600">
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">Resumo do Pedido</h3>
            </div>
            <div className="p-5 space-y-3 max-h-64 overflow-y-auto">
              {items.map(item => (
                <div key={item.product.id} className="flex gap-3">
                  <div className="w-12 h-12 rounded overflow-hidden bg-surface-600 flex-shrink-0">
                    <img src={item.product.image} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-zinc-400 truncate">{item.product.name}</p>
                    <p className="text-[10px] text-zinc-600 font-mono">x{item.quantity}</p>
                  </div>
                  <p className="text-xs text-zinc-300 flex-shrink-0">
                    R$ {(item.product.price * item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              ))}
            </div>
            <div className="px-5 py-4 border-t border-surface-600 space-y-2">
              <div className="flex justify-between text-sm text-zinc-500">
                <span>Subtotal</span>
                <span>R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Frete</span>
                <span className={shipping === 0 ? 'text-green-400' : 'text-zinc-400'}>
                  {shipping === 0 ? 'Grátis' : `R$ ${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between font-medium pt-2 border-t border-surface-600">
                <span className="text-zinc-300">Total</span>
                <span className="text-brand-orange font-display text-lg">
                  R$ {finalTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
