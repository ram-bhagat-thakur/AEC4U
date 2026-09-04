import { ArrowRight, LockKeyhole, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function AdminLogin() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [status, setStatus] = useState('')
  if (localStorage.getItem('adminToken')) return <Navigate to="/admin/dashboard" replace />
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })
  async function login(event) {
    event.preventDefault()
    setStatus('Checking credentials...')
    try {
      const response = await fetch(`${API_URL}/admin/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Unable to sign in')
      localStorage.setItem('adminToken', data.token)
      localStorage.setItem('adminUser', JSON.stringify(data.admin))
      navigate('/admin/dashboard', { replace: true })
    } catch (error) {
      setStatus(error.message === 'Failed to fetch' ? 'The server is not reachable. Start the backend and try again.' : error.message)
    }
  }
  return <main className="grid min-h-screen place-items-center bg-slate px-6 py-16 text-navy"><div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-navy/10 lg:grid-cols-[.85fr_1.15fr]"><div className="bg-navy p-9 text-white sm:p-12"><Link to="/" className="text-sm font-bold text-teal">Education Consultancy For You</Link><div className="mt-24"><ShieldCheck className="text-teal" size={34} /><h1 className="mt-7 font-display text-4xl font-bold leading-tight">Keep every student conversation moving.</h1><p className="mt-4 leading-7 text-white/60">Manage leads, verify student voices, and publish timely guidance from one focused workspace.</p></div></div><form className="p-9 sm:p-12" onSubmit={login}><div className="flex size-12 items-center justify-center rounded-2xl bg-teal/15 text-teal-dark"><LockKeyhole size={23} /></div><p className="mt-8 text-xs font-bold uppercase tracking-[.18em] text-teal-dark">Admin portal</p><h2 className="mt-2 font-display text-3xl font-bold">Welcome back</h2><p className="mt-2 text-sm text-navy/55">Sign in to access the consultancy workspace.</p><div className="mt-8 grid gap-4"><label className="grid gap-2 text-sm font-bold">Email<input className="rounded-xl border border-navy/10 bg-slate px-4 py-3 font-normal outline-none focus:border-teal" type="email" name="email" value={form.email} onChange={update} required autoComplete="email" placeholder="admin@example.com" /></label><label className="grid gap-2 text-sm font-bold">Password<input className="rounded-xl border border-navy/10 bg-slate px-4 py-3 font-normal outline-none focus:border-teal" type="password" name="password" value={form.password} onChange={update} required autoComplete="current-password" placeholder="Your password" /></label></div><button className="mt-6 w-full rounded-xl bg-navy px-5 py-3.5 font-bold text-white hover:bg-teal hover:text-navy" type="submit">Sign in <ArrowRight className="ml-1 inline" size={16} /></button>{status && <p className="mt-4 text-sm font-semibold text-red-700" role="alert">{status}</p>}<Link to="/" className="mt-6 block text-center text-sm font-semibold text-navy/50 hover:text-teal-dark">Return to website</Link></form></div></main>
}

export default AdminLogin
