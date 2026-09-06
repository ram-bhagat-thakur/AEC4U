import { BudgetCalculator, CollegeFinder, RankPredictor } from '../components/tools'
import { useSearchParams } from 'react-router-dom'

function Tools() {
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedTool = ['rank', 'finder', 'budget'].includes(searchParams.get('tool')) ? searchParams.get('tool') : 'rank'
  const tabs = [['rank', 'Rank predictor'], ['finder', 'College finder'], ['budget', 'Fee calculator']]
  return <main className="bg-slate px-6 py-14 text-navy lg:px-10 lg:py-20"><div className="mx-auto max-w-7xl"><p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">Decision tools</p><h1 className="mt-3 max-w-3xl font-display text-5xl font-bold leading-tight">Use your real numbers to plan the next move.</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-navy/60">These tools read the college records stored in the backend, including cutoff fields, total package estimates, and course durations.</p><div className="mt-8 flex flex-wrap gap-2" role="tablist">{tabs.map(([id, label]) => <button className={`rounded-xl px-4 py-3 text-sm font-bold ${selectedTool === id ? 'bg-navy text-white' : 'bg-white text-navy/60 hover:text-navy'}`} type="button" role="tab" aria-selected={selectedTool === id} onClick={() => setSearchParams({ tool: id })} key={id}>{label}</button>)}</div><div className="mt-6">{selectedTool === 'rank' && <RankPredictor />}{selectedTool === 'finder' && <CollegeFinder />}{selectedTool === 'budget' && <BudgetCalculator />}</div></div></main>
}

export default Tools
