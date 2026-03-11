const Footer = () => {
  return (
    <footer className="mt-10 border-t border-white/10 bg-slate-950/80 py-4">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} EventTrack Inc. All rights reserved.</p>
        <div className="flex flex-wrap gap-4">
          <button className="transition-colors hover:text-slate-300">
            Status
          </button>
          <button className="transition-colors hover:text-slate-300">
            Privacy
          </button>
          <button className="transition-colors hover:text-slate-300">
            Terms
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer

