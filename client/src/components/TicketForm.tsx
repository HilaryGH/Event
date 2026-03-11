import type { FormEvent } from 'react'
import { useState } from 'react'

type Props = {
  price: number
  onSubmit: (data: { name: string; email: string; tickets: number }) => Promise<void>
}

const TicketForm = ({ price, onSubmit }: Props) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [tickets, setTickets] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const totalPrice = tickets * price

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!name || !email || !tickets) {
      setError('Please fill in all fields.')
      return
    }

    try {
      setIsSubmitting(true)
      await onSubmit({ name, email, tickets })
    } catch (err) {
      setError('Failed to place order. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/80 p-4 shadow-lg shadow-slate-950/60"
    >
      <h3 className="text-sm font-semibold text-slate-50">Buy Tickets</h3>

      <div className="space-y-3 text-xs text-slate-300">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="font-medium text-slate-200">
            Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
            placeholder="Jane Doe"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="font-medium text-slate-200">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
            placeholder="jane@example.com"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="tickets" className="font-medium text-slate-200">
            Number of tickets
          </label>
          <input
            id="tickets"
            type="number"
            min={1}
            value={tickets}
            onChange={(e) => setTickets(Math.max(1, Number(e.target.value)))}
            className="w-28 rounded-lg border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
          />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/5 pt-3 text-xs text-slate-200">
        <span>Total</span>
        <span className="text-sm font-semibold text-slate-50">
          ${totalPrice.toFixed(2)}
        </span>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-100">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-fuchsia-500 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_16px_50px_rgba(79,70,229,0.75)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_70px_rgba(79,70,229,0.9)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? 'Processing...' : 'Confirm Purchase'}
      </button>
    </form>
  )
}

export default TicketForm

