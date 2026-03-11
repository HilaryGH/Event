import type { FormEvent } from 'react'
import { useState, useEffect } from 'react'
import type { Event } from './EventCard'

type Props = {
  initialEvent?: Event | null
  onSubmit: (
    payload: Omit<Event, '_id'>,
  ) => Promise<void> | void
  onCancel?: () => void
}

const emptyValues = {
  title: '',
  description: '',
  date: '',
  location: '',
  price: 0,
  image: '',
}

const AdminEventForm = ({ initialEvent, onSubmit, onCancel }: Props) => {
  const [values, setValues] = useState<Omit<Event, '_id'>>(emptyValues)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (initialEvent) {
      setValues({
        title: initialEvent.title,
        description: initialEvent.description,
        date: initialEvent.date.slice(0, 16), // ISO to datetime-local
        location: initialEvent.location,
        price: initialEvent.price,
        image: initialEvent.image,
      })
    } else {
      setValues(emptyValues)
    }
  }, [initialEvent])

  const handleChange = (
    field: keyof Omit<Event, '_id'>,
    value: string | number,
  ) => {
    setValues((prev) => ({
      ...prev,
      [field]: field === 'price' ? Number(value) : value,
    }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    if (
      !values.title ||
      !values.description ||
      !values.date ||
      !values.location ||
      !values.price ||
      !values.image
    ) {
      setError('Please fill in all fields.')
      return
    }

    try {
      setIsSubmitting(true)
      await onSubmit(values)
      if (!initialEvent) {
        setValues(emptyValues)
      }
    } catch (err) {
      setError('Failed to save event. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/80 p-4 shadow-lg shadow-slate-950/60"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-50">
          {initialEvent ? 'Edit event' : 'Add new event'}
        </h3>
        {onCancel && initialEvent && (
          <button
            type="button"
            onClick={onCancel}
            className="text-xs text-slate-400 hover:text-slate-200"
          >
            Cancel
          </button>
        )}
      </div>

      <div className="grid gap-3 text-xs text-slate-300 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="title" className="font-medium text-slate-200">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={values.title}
            onChange={(e) => handleChange('title', e.target.value)}
            className="rounded-lg border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
          />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="description"
            className="font-medium text-slate-200"
          >
            Description
          </label>
          <textarea
            id="description"
            value={values.description}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={3}
            className="rounded-lg border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="date" className="font-medium text-slate-200">
            Date & time
          </label>
          <input
            id="date"
            type="datetime-local"
            value={values.date}
            onChange={(e) => handleChange('date', e.target.value)}
            className="rounded-lg border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="location" className="font-medium text-slate-200">
            Location
          </label>
          <input
            id="location"
            type="text"
            value={values.location}
            onChange={(e) => handleChange('location', e.target.value)}
            className="rounded-lg border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="price" className="font-medium text-slate-200">
            Price
          </label>
          <input
            id="price"
            type="number"
            min={0}
            value={values.price}
            onChange={(e) => handleChange('price', e.target.value)}
            className="w-full rounded-lg border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
          />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="image" className="font-medium text-slate-200">
            Image URL
          </label>
          <input
            id="image"
            type="url"
            value={values.image}
            onChange={(e) => handleChange('image', e.target.value)}
            className="rounded-lg border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-100">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center rounded-full bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-900 shadow-md shadow-slate-950/40 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? 'Saving...' : initialEvent ? 'Save changes' : 'Create event'}
      </button>
    </form>
  )
}

export default AdminEventForm

