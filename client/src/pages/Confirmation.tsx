import { useLocation, useNavigate } from 'react-router-dom'

type ConfirmationState = {
  order?: {
    _id: string
    tickets: number
    totalPrice: number
  }
  event?: {
    title: string
  }
}

const Confirmation = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const state = (location.state || {}) as ConfirmationState

  if (!state.order || !state.event) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-50">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-600/40 bg-slate-900/80 px-4 py-3 text-sm text-slate-200">
            No order details found. Please purchase tickets again.
          </div>
        </div>
      </div>
    )
  }

  const { order, event } = state

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-50">
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-emerald-400/40 bg-emerald-500/10 p-6 shadow-xl shadow-emerald-500/30">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400 text-slate-950 shadow-md shadow-emerald-500/40">
              ✓
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-50">
                Order confirmed
              </h1>
              <p className="text-xs text-emerald-100">
                Your tickets have been reserved successfully.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 text-sm text-slate-100 sm:grid-cols-2">
            <div className="space-y-1 rounded-2xl bg-slate-950/40 p-4">
              <p className="text-xs text-slate-400">Order ID</p>
              <p className="break-all text-xs font-mono text-slate-100">
                {order._id}
              </p>
            </div>

            <div className="space-y-1 rounded-2xl bg-slate-950/40 p-4">
              <p className="text-xs text-slate-400">Event</p>
              <p className="text-sm font-semibold text-slate-50">
                {event.title}
              </p>
            </div>

            <div className="space-y-1 rounded-2xl bg-slate-950/40 p-4">
              <p className="text-xs text-slate-400">Tickets</p>
              <p className="text-sm font-semibold text-slate-50">
                {order.tickets}
              </p>
            </div>

            <div className="space-y-1 rounded-2xl bg-slate-950/40 p-4">
              <p className="text-xs text-slate-400">Total paid</p>
              <p className="text-sm font-semibold text-slate-50">
                ${order.totalPrice.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-200">
            <p>
              A confirmation email has been sent to you. Present your QR or code
              at the entrance.
            </p>
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-950 shadow-md shadow-slate-950/40 transition hover:bg-white"
            >
              Back to events
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Confirmation

