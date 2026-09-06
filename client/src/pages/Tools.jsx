import { BudgetCalculator, CollegeFinder, RankPredictor } from '../components/tools'

function Tools() {
  return <main className="bg-slate px-6 py-14 text-navy lg:px-10 lg:py-20"><div className="mx-auto max-w-7xl"><p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">Decision tools</p><h1 className="mt-3 max-w-3xl font-display text-5xl font-bold leading-tight">Use your real numbers to plan the next move.</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-navy/60">These tools read the college records stored in the backend, including cutoff fields, total package estimates, and course durations.</p><div className="mt-12 grid gap-6 lg:grid-cols-2"><RankPredictor /><CollegeFinder /><div className="lg:col-span-2"><BudgetCalculator /></div></div></div></main>
}

export default Tools
