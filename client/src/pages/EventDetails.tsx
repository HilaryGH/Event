import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../services/api'
import type { Event } from '../components/EventCard'
import TicketForm from '../components/TicketForm'
import LoadingSpinner from '../components/LoadingSpinner'

const EventDetails = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [event, setEvent] = useState<Event | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setIsLoading(true)
        const res = await api.get<Event>(`/events/${id}`)
        setEvent(res.data)
      } catch (err) {
        setError('Failed to load event. Please try again.')
      } finally {
        setIsLoading(false)
      }
    }

    if (id) {
      fetchEvent()
    }
  }, [id])

  const handlePurchase = async (payload: {
    name: string
    email: string
    tickets: number
  }) => {
    if (!event) return

    const res = await api.post('/orders', {
      ...payload,
      eventId: event._id,
    })

    navigate('/confirmation', {
      state: {
        order: res.data,
        event,
      },
    })
  }

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-50">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-100">
            {error}
          </div>
        </div>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-50">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-sm text-slate-300">Event not found.</p>
        </div>
      </div>
    )
  }

  const formattedDate = new Date(event.date).toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-50">
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-5">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl shadow-slate-950/80">
              <img
                src={event.image}
                alt={event.title}
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                {formattedDate}
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                {event.title}
              </h1>
              <p className="text-sm leading-relaxed text-slate-300">
                {event.description}
              </p>
            </div>

            <div className="mt-4 grid gap-4 text-sm text-slate-200 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">
                <p className="text-xs text-slate-400">Location</p>
                <p className="mt-1">{event.location}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">
                <p className="text-xs text-slate-400">Ticket price</p>
                <p className="mt-1 text-sm font-semibold text-slate-50">
                  ${event.price.toFixed(2)}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">
                <p className="text-xs text-slate-400">Availability</p>
                <p className="mt-1">Instant confirmation</p>
              </div>
            </div>
          </div>

          <div className="lg:pl-4">
            <TicketForm price={event.price} onSubmit={handlePurchase} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventDetails

