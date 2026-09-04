import { Bell, ChevronDown, Compass, Menu, Search, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const menuGroups = [
  { label: 'Study in India', links: [['Medical & MBBS', '/india'], ['Engineering', '/india'], ['Management & Law', '/india']] },
  { label: 'Study Abroad', links: [['Russia & Georgia', '/abroad'], ['Kazakhstan & Asia', '/abroad'], ['UK, USA & Canada', '/abroad']] },
]

function Navbar() {
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="relative z-30 border-b border-navy/5 bg-slate/90 px-6 py-5 backdrop-blur lg:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Education Consultancy For You home">
          <span className="grid size-11 place-items-center rounded-2xl bg-teal text-navy shadow-lg shadow-teal/20"><Compass size={22} /></span>
          <span className="font-display text-lg font-bold leading-tight">Education<br /><span className="text-teal-dark">Consultancy For You</span></span>
        </Link>

        <div className="hidden items-center gap-7 text-sm font-semibold text-navy/70 xl:flex">
          {menuGroups.map((group) => <div className="relative" key={group.label}>
            <button type="button" className="flex items-center gap-1 hover:text-teal-dark" onClick={() => setOpenMenu(openMenu === group.label ? null : group.label)} aria-expanded={openMenu === group.label}>{group.label} <ChevronDown size={15} /></button>
            {openMenu === group.label && <div className="absolute left-0 top-9 w-56 rounded-2xl border border-navy/5 bg-white p-2 shadow-2xl shadow-navy/10">{group.links.map(([label, path]) => <Link className="block rounded-xl px-3 py-2.5 hover:bg-teal/10 hover:text-teal-dark" to={path} key={label} onClick={() => setOpenMenu(null)}>{label}</Link>)}</div>}
          </div>)}
          <Link to="/exams" className="hover:text-teal-dark">Exam Hub</Link>
          <Link to="/colleges" className="hover:text-teal-dark">College Finder</Link>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button type="button" className="flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-2.5 text-sm font-semibold text-navy/55 hover:border-teal hover:text-navy" aria-label="Search colleges and courses"><Search size={16} /> Search</button>
          <Link to="/notices" className="relative grid size-11 place-items-center rounded-full border border-navy/10 bg-white text-navy/65 hover:border-teal hover:text-teal-dark" aria-label="View announcements"><Bell size={18} /><span className="absolute right-1 top-1 size-2.5 rounded-full bg-teal ring-2 ring-white" aria-label="Unread announcements" /></Link>
          <Link to="/book" className="rounded-full bg-navy px-5 py-3 text-sm font-bold text-white shadow-xl shadow-navy/15 transition hover:bg-teal hover:text-navy">Book consultation</Link>
        </div>

        <button type="button" className="rounded-lg p-2 lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation menu" aria-expanded={mobileOpen}>{mobileOpen ? <X /> : <Menu />}</button>
      </div>
      {mobileOpen && <div className="absolute left-6 right-6 top-full mt-1 rounded-2xl border border-navy/5 bg-white p-4 shadow-2xl lg:hidden"><div className="grid gap-1 font-semibold">{menuGroups.flatMap((group) => group.links).map(([label, path]) => <Link to={path} className="rounded-xl px-3 py-3 hover:bg-teal/10" key={label} onClick={() => setMobileOpen(false)}>{label}</Link>)}<Link to="/exams" className="rounded-xl px-3 py-3 hover:bg-teal/10" onClick={() => setMobileOpen(false)}>Exam Hub</Link><Link to="/book" className="mt-2 rounded-xl bg-navy px-3 py-3 text-center text-white" onClick={() => setMobileOpen(false)}>Book a consultation</Link></div></div>}
    </nav>
  )
}

export default Navbar
