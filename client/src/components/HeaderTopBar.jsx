import { Mail, MessageCircle, PhoneCall } from 'lucide-react'
import { Link } from 'react-router-dom'

function HeaderTopBar() {
  return (
    <div className="bg-navy px-6 py-2.5 text-xs font-semibold text-white/75 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <span className="text-white/55">India's trusted admissions guidance desk</span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a className="flex items-center gap-1.5 hover:text-teal" href="tel:+919876543210"><PhoneCall size={14} className="text-teal" /> Hotline: +91 98765 43210</a>
          <a className="flex items-center gap-1.5 hover:text-teal" href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"><MessageCircle size={14} className="text-teal" /> WhatsApp us</a>
          <a className="hidden items-center gap-1.5 hover:text-teal sm:flex" href="mailto:hello@educationconsultancyforyou.com"><Mail size={14} className="text-teal" /> hello@educationconsultancyforyou.com</a>
          <a className="hidden hover:text-teal lg:inline" href="https://www.nmc.org.in" target="_blank" rel="noopener noreferrer">NMC portal</a>
          <Link className="text-teal hover:text-white" to="/book">Free consultation <span aria-hidden="true">&rarr;</span></Link>
        </div>
      </div>
    </div>
  )
}

export default HeaderTopBar
