import { useEffect, useMemo, useState } from 'react'
import api from '../services/api'
import EventGrid from '../components/EventGrid'
import type { Event } from '../components/EventCard'

const Home = () => {
  const [events, setEvents] = useState<Event[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | undefined>()
  const [search, setSearch] = useState('')
  const [locationFilter, setLocationFilter] = useState('')

  useEffect(() => {
    const fetchEvents = async () => {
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

    fetchEvents()
  }, [])

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchSearch =
        !search ||
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.description.toLowerCase().includes(search.toLowerCase())
      const matchLocation =
        !locationFilter ||
        event.location.toLowerCase().includes(locationFilter.toLowerCase())
      return matchSearch && matchLocation
    })
  }, [events, search, locationFilter])

  const uniqueLocations = useMemo(
    () => Array.from(new Set(events.map((e) => e.location))).sort(),
    [events],
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-50">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="mt-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-100 shadow-sm shadow-indigo-500/40 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Discover & sell tickets to modern events</span>
          </div>
          <div className="space-y-3">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
              Explore upcoming events and secure your spot in seconds.
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Search by keywords, filter by location, and book tickets with a
              fast, secure checkout experience built for modern teams.
            </p>
          </div>
        </section>

        {/* Search & filters */}
        <section className="mt-8 rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-lg shadow-slate-950/80">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex-1 space-y-2">
              <label
                htmlFor="search"
                className="block text-xs font-medium text-slate-200"
              >
                Search events
              </label>
              <input
                id="search"
                type="text"
                placeholder="Search by title or description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
              />
            </div>

            <div className="w-full space-y-2 sm:w-64">
              <label
                htmlFor="location"
                className="block text-xs font-medium text-slate-200"
              >
                Filter by location
              </label>
              <select
                id="location"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full rounded-lg border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
              >
                <option value="">All locations</option>
                {uniqueLocations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Event grid */}
        <section className="mt-8">
          <EventGrid events={filteredEvents} isLoading={isLoading} error={error} />
        </section>
      </div>
    </div>
  )
}

export default Home

