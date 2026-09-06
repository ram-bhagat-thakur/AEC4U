import { Calculator, IndianRupee } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const emptyInputs = { collegeId: '', duration: '', tuition: '', hostel: '', insurance: '0', visaFlight: '0', currency: 'INR' }

function BudgetCalculator() {
  const [colleges, setColleges] = useState([])
  const [inputs, setInputs] = useState(emptyInputs)
  const [status, setStatus] = useState('Loading fee records...')

  useEffect(() => {
    fetch(`${API_URL}/colleges?page=1&limit=100`)
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Unable to load colleges')))
      .then((data) => { setColleges(data.colleges || []); setStatus('') })
      .catch((error) => setStatus(error.message))
  }, [])

  const selected = colleges.find((college) => college._id === inputs.collegeId)
  const update = (event) => setInputs({ ...inputs, [event.target.name]: event.target.value })
  function selectCollege(event) {
    const college = colleges.find((item) => item._id === event.target.value)
    setInputs({ ...inputs, collegeId: event.target.value, duration: college?.courseDurationYears || '', tuition: college?.tuitionFee || '', hostel: college?.hostelFee || '' })
  }

  const totals = useMemo(() => {
    const duration = Number(inputs.duration) || 0
    const tuition = Number(inputs.tuition) || 0
    const hostel = Number(inputs.hostel) || 0
    const insurance = Number(inputs.insurance) || 0
    const visaFlight = Number(inputs.visaFlight) || 0
    const recurringAnnual = tuition + hostel + insurance
    const fullCourse = recurringAnnual * duration + visaFlight
    return { duration, tuition, hostel, insurance, visaFlight, recurringAnnual, fullCourse }
  }, [inputs])

  const formatMoney = (value) => `Rs ${value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`
  return <section className="rounded-3xl bg-white p-6 shadow-sm"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">Database fee tool</p><h2 className="mt-2 font-display text-2xl font-bold">Budget calculator</h2><p className="mt-2 text-sm text-navy/55">Starts with tuition, hostel, and duration stored for the selected college.</p></div><span className="grid size-11 place-items-center rounded-2xl bg-teal/15 text-teal-dark"><Calculator size={21} /></span></div>{status && <p className="mt-5 text-sm font-semibold text-navy/55" role="status">{status}</p>}<div className="mt-6 grid gap-3 sm:grid-cols-2"><select className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm sm:col-span-2" value={inputs.collegeId} onChange={selectCollege}><option value="">Choose a college from the database</option>{colleges.map((college) => <option value={college._id} key={college._id}>{college.name} · {college.course}</option>)}</select><label className="grid gap-1 text-xs font-bold text-navy/60">Duration (years)<input className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm font-normal" name="duration" type="number" min="1" max="12" value={inputs.duration} onChange={update} /></label><label className="grid gap-1 text-xs font-bold text-navy/60">Tuition / year (INR)<input className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm font-normal" name="tuition" type="number" min="0" value={inputs.tuition} onChange={update} /></label><label className="grid gap-1 text-xs font-bold text-navy/60">Hostel / year (INR)<input className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm font-normal" name="hostel" type="number" min="0" value={inputs.hostel} onChange={update} /></label><label className="grid gap-1 text-xs font-bold text-navy/60">Insurance / year (INR)<input className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm font-normal" name="insurance" type="number" min="0" value={inputs.insurance} onChange={update} /></label><label className="grid gap-1 text-xs font-bold text-navy/60 sm:col-span-2">Visa + flights, one-time (INR)<input className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm font-normal" name="visaFlight" type="number" min="0" value={inputs.visaFlight} onChange={update} /></label></div>{selected && <p className="mt-4 text-xs text-navy/50">Selected database record: {selected.courseDurationYears} years · stored full-course package estimate {formatMoney(selected.totalPackageCost || 0)}. Editable inputs are used for the estimate below.</p>}<div className="mt-6 grid gap-3 sm:grid-cols-2"><div className="rounded-2xl bg-slate p-5"><p className="text-xs font-bold uppercase tracking-wider text-navy/50">Estimated yearly recurring cost</p><p className="mt-2 flex items-center gap-1 font-display text-2xl font-bold"><IndianRupee size={20} />{formatMoney(totals.recurringAnnual).replace('Rs ', '')}</p></div><div className="rounded-2xl bg-navy p-5 text-white"><p className="text-xs font-bold uppercase tracking-wider text-teal">Estimated full course</p><p className="mt-2 font-display text-2xl font-bold">{formatMoney(totals.fullCourse)}</p><p className="mt-1 text-xs text-white/50">{totals.duration || 0} years plus one-time costs</p></div></div></section>
}

export default BudgetCalculator
