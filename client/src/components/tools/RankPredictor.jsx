import { ArrowRight, BarChart3, LoaderCircle, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const examOptions = {
  'NEET UG': 'Medical',
  'JEE Main': 'Engineering',
  CAT: 'Management',
  CLAT: 'Law',
}

function cutoffNumbers(value) {
  return String(value || '').match(/\d+(?:\.\d+)?/g)?.map(Number) || []
}

function RankPredictor() {
  const [exam, setExam] = useState('NEET UG')
  const [category, setCategory] = useState('General')
  const [mode, setMode] = useState('score')
  const [value, setValue] = useState('')
  const [matches, setMatches] = useState([])
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  async function predict(event) {
    event.preventDefault()
    const input = Number(value)
    if (!Number.isFinite(input) || input <= 0) return setStatus(`Enter a valid ${mode === 'score' ? 'score' : 'rank'}.`)
    setLoading(true)
    setStatus('')
    try {
      const response = await fetch(`${API_URL}/colleges?stream=${encodeURIComponent(examOptions[exam])}&limit=100&page=1`)
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Unable to load cutoff data')
      const eligible = (data.colleges || []).filter((college) => college.cutoffExam?.toLowerCase().includes(exam.toLowerCase()))
      const ranked = eligible.map((college) => {
        const cutoffs = cutoffNumbers(college.cutoffScore)
        if (mode === 'rank') {
          if (!college.cutoffRank) return null
          const ratio = input / college.cutoffRank
          return { college, confidence: ratio <= 0.7 ? 'High Confidence' : ratio <= 1.3 ? 'Moderate Chance' : 'Dream College', distance: Math.abs(input - college.cutoffRank) }
        }
        const highest = Math.max(...cutoffs, 0)
        const lowest = Math.min(...cutoffs, 0)
        if (!highest) return null
        const margin = input - lowest
        return { college, confidence: margin >= 0 ? 'High Confidence' : input >= lowest * 0.95 ? 'Moderate Chance' : 'Dream College', distance: Math.abs(input - lowest) }
      }).filter(Boolean).sort((left, right) => left.distance - right.distance).slice(0, 6)
      setMatches(ranked)
      setStatus(ranked.length ? `${ranked.length} database-backed matches for ${category} ${exam}. Category cutoffs can vary by counselling round.` : `No stored ${exam} cutoffs matched. Try another exam or speak with an advisor.`)
    } catch (error) {
      setMatches([])
      setStatus(error.message)
    } finally {
      setLoading(false)
    }
  }

  return <section className="rounded-3xl bg-white p-6 shadow-sm"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">Database tool</p><h2 className="mt-2 font-display text-2xl font-bold">Rank predictor</h2><p className="mt-2 text-sm text-navy/55">Matches your input against stored college cutoff fields.</p></div><span className="grid size-11 place-items-center rounded-2xl bg-teal/15 text-teal-dark"><BarChart3 size={21} /></span></div><form className="mt-6 grid gap-3 sm:grid-cols-2" onSubmit={predict}><select className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm" value={exam} onChange={(event) => setExam(event.target.value)}>{Object.keys(examOptions).map((item) => <option key={item}>{item}</option>)}</select><select className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm" value={category} onChange={(event) => setCategory(event.target.value)}>{['General', 'OBC', 'SC', 'ST'].map((item) => <option key={item}>{item}</option>)}</select><select className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm" value={mode} onChange={(event) => setMode(event.target.value)}><option value="score">Score / percentile</option><option value="rank">Rank</option></select><input className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm" inputMode="decimal" value={value} onChange={(event) => setValue(event.target.value)} placeholder={mode === 'score' ? 'e.g. 680 or 98.5' : 'e.g. 2500'} required /><button className="rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white hover:bg-teal hover:text-navy sm:col-span-2" type="submit" disabled={loading}>{loading ? <><LoaderCircle className="mr-2 inline animate-spin" size={16} /> Checking database...</> : <>Show shortlist <ArrowRight className="ml-1 inline" size={16} /></>}</button></form>{status && <p className="mt-4 text-sm font-semibold text-teal-dark" role="status">{status}</p>}{matches.length > 0 && <div className="mt-6 grid gap-3">{matches.map(({ college, confidence }) => <article className="rounded-2xl border border-navy/10 p-4" key={college._id}><div className="flex items-start justify-between gap-3"><div><h3 className="font-bold">{college.name}</h3><p className="mt-1 text-xs text-navy/50">{college.country} · {college.course}</p></div><span className={`rounded-full px-2 py-1 text-[11px] font-bold ${confidence === 'High Confidence' ? 'bg-teal/20 text-teal-dark' : confidence === 'Moderate Chance' ? 'bg-amber-100 text-amber-800' : 'bg-slate text-navy/60'}`}>{confidence}</span></div><p className="mt-3 flex items-center gap-2 text-xs text-navy/55"><ShieldCheck size={14} className="text-teal-dark" /> Stored cutoff: {college.cutoffScore || `rank ${college.cutoffRank}`}</p></article>)}</div>}{matches.length > 0 && <Link className="mt-5 inline-block text-sm font-bold text-teal-dark" to="/book">Book seat counselling <ArrowRight className="ml-1 inline" size={15} /></Link>}</section>
}

export default RankPredictor
