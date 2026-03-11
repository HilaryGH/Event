import { useEffect, useState } from 'react'
import api from '../services/api'
import type { Event } from '../components/EventCard'
import AdminEventForm from '../components/AdminEventForm'

const Admin = () => {
  const [events, setEvents] = useState<Event[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)

  const loadEvents = async () => {
    try {
      setIsLoading(true)
      const res = await api.get<Event[]>('/events')
      setEvents(res.data)
    } catch (err) {
      setError('Failed to load events. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadEvents()
  }, [])

  const handleCreate = async (payload: Omit<Event, '_id'>) => {
    await api.post('/events', payload)
    await loadEvents()
  }

  const handleUpdate = async (payload: Omit<Event, '_id'>) => {
    if (!selectedEvent) return
    await api.put(`/events/${selectedEvent._id}`, payload)
    setSelectedEvent(null)
    await loadEvents()
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this event?')) return
    await api.delete(`/events/${id}`)
    await loadEvents()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-50">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
              Admin dashboard
            </h1>
            <p className="text-xs text-slate-400">
              Manage events, update details, and remove outdated listings.
            </p>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.1fr,1.2fr]">
          <AdminEventForm
            initialEvent={selectedEvent}
            onSubmit={selectedEvent ? handleUpdate : handleCreate}
            onCancel={() => setSelectedEvent(null)}
          />

          <section className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-lg shadow-slate-950/80">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-50">
                Events list
              </h2>
              {isLoading && (
                <span className="text-xs text-slate-400">Loading...</span>
              )}
            </div>

            {error && (
              <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-100">
                {error}
              </div>
            )}

            {!events.length && !isLoading ? (
              <p className="text-xs text-slate-400">
                No events yet. Use the form to create one.
              </p>
            ) : (
              <ul className="divide-y divide-white/5 text-xs text-slate-200">
                {events.map((event) => (
                  <li
                    key={event._id}
                    className="flex items-center justify-between gap-3 py-2"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-slate-50">
                        {event.title}
                      </p>
                      <p className="flex items-center gap-2 text-[11px] text-slate-400">
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                        <span className="h-1 w-1 rounded-full bg-slate-500" />
                        <span>{event.location}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedEvent(event)}
                        className="rounded-full border border-slate-600/80 px-3 py-1 text-[11px] text-slate-100 hover:border-slate-300 hover:bg-slate-800/60"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(event._id)}
                        className="rounded-full border border-red-500/60 px-3 py-1 text-[11px] text-red-100 hover:bg-red-500/10"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default Admin

