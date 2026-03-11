import { Link } from 'react-router-dom'

export type Event = {
  _id: string
  title: string
  description: string
  date: string
  location: string
  price: number
  image: string
}

type Props = {
  event: Event
}

const EventCard = ({ event }: Props) => {
  const eventDate = new Date(event.date).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  console.log('Image URL:', event.image)

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 shadow-lg shadow-slate-950/60 transition hover:-translate-y-1 hover:border-indigo-400/70 hover:shadow-[0_24px_70px_rgba(79,70,229,0.7)]">
      <div className="relative h-40 w-full overflow-hidden sm:h-44">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105 group-hover:brightness-110"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 rounded-full bg-slate-950/75 px-2.5 py-1 text-xs font-medium text-slate-50 shadow-md shadow-slate-950/80">
          {event.location}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
            {eventDate}
          </p>
          <h3 className="line-clamp-2 text-sm font-semibold text-slate-50 group-hover:text-white">
            {event.title}
          </h3>
        </div>

        <p className="line-clamp-2 text-xs text-slate-400">
          {event.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <p className="text-sm font-semibold text-slate-50">
            ${event.price.toFixed(2)}
            <span className="ml-1 text-xs font-normal text-slate-400">
              / ticket
            </span>
          </p>
          <Link
            to={`/event/${event._id}`}
            className="inline-flex items-center rounded-full bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/40 transition hover:bg-indigo-400 hover:shadow-indigo-500/60"
          >
            Buy Ticket
          </Link>
        </div>
      </div>
    </article>
  )
}

export default EventCard

