import { ArrowLeft, ArrowRight, Bell, CalendarDays, LoaderCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function NoticeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [notice, setNotice] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')
    fetch(`${API_URL}/notices/${id}`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : response.json().then((body) => Promise.reject(new Error(body.message || 'Notice not found'))))
      .then(setNotice)
      .catch((requestError) => { if (requestError.name !== 'AbortError') setError(requestError.message) })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [id])

  if (loading) return <main className="grid min-h-[60vh] place-items-center bg-slate text-navy"><p className="flex items-center gap-2 text-sm text-navy/50"><LoaderCircle className="animate-spin" size={18} /> Loading notice...</p></main>
  if (error || !notice) return <main className="grid min-h-[60vh] place-items-center bg-slate p-6 text-center text-navy"><div><p className="flex items-center justify-center gap-2 text-sm font-bold text-red-700"><Bell size={16} /> {error || 'Notice not found'}</p><button className="mt-5 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white" type="button" onClick={() => navigate('/notices')}>Back to notices</button></div></main>

  return <main className="bg-slate px-6 py-14 text-navy lg:px-10 lg:py-20"><article className="mx-auto max-w-4xl"><Link className="flex items-center gap-2 text-sm font-bold text-teal-dark" to="/notices"><ArrowLeft size={16} /> Back to notices</Link><div className="mt-8 rounded-3xl bg-white p-7 shadow-sm lg:p-12"><div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider"><span className="rounded-full bg-teal/15 px-3 py-1 text-teal-dark">{notice.category}</span><span className="flex items-center gap-1 text-navy/40"><CalendarDays size={14} /> {new Date(notice.publishedAt || notice.createdAt).toLocaleDateString('en-IN')}</span></div><h1 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl">{notice.title}</h1>{notice.summary && <p className="mt-5 text-lg leading-8 text-navy/60">{notice.summary}</p>}<div className="mt-8 whitespace-pre-wrap border-t border-navy/10 pt-8 text-base leading-8 text-navy/75">{notice.content}</div>{(notice.targetExam || notice.targetCollege || notice.tags?.length) && <div className="mt-8 border-t border-navy/10 pt-6"><p className="text-xs font-bold uppercase tracking-wider text-navy/45">Notice details</p><div className="mt-3 flex flex-wrap gap-2">{notice.targetExam && <span className="rounded-full bg-slate px-3 py-2 text-sm font-semibold">Exam: {notice.targetExam}</span>}{notice.targetCollege && <span className="rounded-full bg-slate px-3 py-2 text-sm font-semibold">College: {notice.targetCollege}</span>}{(notice.tags || []).map((tag) => <span className="rounded-full bg-teal/15 px-3 py-2 text-sm font-semibold text-teal-dark" key={tag}>#{tag}</span>)}</div></div>}<div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy p-5 text-white"><div><p className="font-display text-xl font-bold">Need help with this update?</p><p className="mt-1 text-sm text-white/60">Talk to an advisor about your next step.</p></div><Link className="rounded-xl bg-teal px-4 py-3 text-sm font-bold text-navy" to="/book">Start an inquiry <ArrowRight className="ml-1 inline" size={15} /></Link></div></div></article></main>
}

export default NoticeDetail