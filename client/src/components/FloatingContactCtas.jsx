import { MessageCircle, PhoneCall } from 'lucide-react'

function FloatingContactCtas() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a className="grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/25 transition hover:-translate-y-1" href="https://wa.me/919876543210" target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp" title="Chat on WhatsApp"><MessageCircle size={22} /></a>
      <a className="grid size-12 place-items-center rounded-full bg-teal text-navy shadow-xl shadow-teal/25 transition hover:-translate-y-1" href="tel:+919876543210" aria-label="Call an admissions advisor" title="Call an advisor"><PhoneCall size={20} /></a>
    </div>
  )
}

export default FloatingContactCtas
