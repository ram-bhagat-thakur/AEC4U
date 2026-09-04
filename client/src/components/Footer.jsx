import { ArrowUpRight, Mail, MapPin, PhoneCall } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-navy px-6 pb-8 pt-14 text-white lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-teal text-navy"><MapPin size={20} /></span><span className="font-display font-bold">Education Consultancy<br /><span className="text-teal">For You</span></span></div><p className="mt-5 max-w-xs text-sm leading-6 text-white/55">Clear, honest guidance for ambitious students choosing their next chapter.</p></div>
        <div><p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-teal">Explore</p><div className="grid gap-3 text-sm text-white/65"><Link className="hover:text-teal" to="/india">Study in India</Link><Link className="hover:text-teal" to="/abroad">Study Abroad</Link><Link className="hover:text-teal" to="/colleges">College Finder</Link><Link className="hover:text-teal" to="/exams">Exam Hub</Link></div></div>
        <div><p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-teal">Destinations</p><div className="grid gap-3 text-sm text-white/65"><span>Russia & Georgia</span><span>Kazakhstan & Asia</span><span>UK, USA & Canada</span><span>All India states</span></div></div>
        <div><p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-teal">Talk to an advisor</p><div className="grid gap-3 text-sm text-white/65"><a className="flex items-center gap-2 hover:text-teal" href="tel:+919876543210"><PhoneCall size={15} /> +91 98765 43210</a><a className="flex items-center gap-2 hover:text-teal" href="mailto:hello@educationconsultancyforyou.com"><Mail size={15} /> hello@educationconsultancyforyou.com</a><Link className="mt-2 flex items-center gap-1 font-bold text-teal" to="/book">Start a conversation <ArrowUpRight size={15} /></Link></div></div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40"><span>© 2026 Education Consultancy For You</span><span>Independent guidance. Verify official admission notices before applying.</span></div>
    </footer>
  )
}

export default Footer
