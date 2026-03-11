import EventCard, { type Event } from './EventCard'

type Props = {
  events: Event[]
  isLoading: boolean
  error?: string
}

const EventGrid = ({ events, isLoading, error }: Props) => {
  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-400 border-t-transparent" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-100">
        {error}
      </div>
    )
  }

  if (!events.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-600/60 bg-slate-900/60 px-6 py-10 text-center text-sm text-slate-300">
        <p className="font-medium text-slate-100">No events available</p>
        <p className="mt-1 text-xs text-slate-400">
          Try adjusting your search or check back later for new events.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event._id} event={event} />
      ))}
    </div>
  )
}

export default EventGrid

