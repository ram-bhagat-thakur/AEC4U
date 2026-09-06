import { ChevronLeft, ChevronRight } from 'lucide-react'

function Pagination({ page, totalPages, onChange }) {
  if (!totalPages || totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)
  return <nav className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination"><button className="grid size-10 place-items-center rounded-xl border border-navy/10 bg-white text-navy disabled:opacity-40" type="button" onClick={() => onChange(page - 1)} disabled={page <= 1} aria-label="Previous page"><ChevronLeft size={17} /></button>{pages.map((number) => <button className={`grid size-10 place-items-center rounded-xl text-sm font-bold ${number === page ? 'bg-navy text-white' : 'border border-navy/10 bg-white text-navy hover:border-teal'}`} type="button" onClick={() => onChange(number)} aria-current={number === page ? 'page' : undefined} key={number}>{number}</button>)}<button className="grid size-10 place-items-center rounded-xl border border-navy/10 bg-white text-navy disabled:opacity-40" type="button" onClick={() => onChange(page + 1)} disabled={page >= totalPages} aria-label="Next page"><ChevronRight size={17} /></button></nav>
}

export default Pagination
