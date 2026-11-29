import { useMemo, useState } from 'react'
import { Activity, ArrowDownRight, ArrowUpRight, CalendarDays, ChartNoAxesCombined, CirclePlus, CreditCard, Database, Download, LayoutDashboard, Pencil, Plus, Search, Settings2, Sparkles, Trash2, Wallet, X } from 'lucide-react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { CATEGORIES, CATEGORY_COLORS } from '../domain/categories.js'
import { summarizeExpenses } from '../domain/expense.js'
import { useExpenses } from './useExpenses.js'

const money = n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(Number(n||0))
const today = () => new Date().toISOString().slice(0,10)
const currentMonth = () => today().slice(0,7)
const monthLabel = m => new Date(`${m}-02T12:00:00`).toLocaleDateString('en-US',{month:'long',year:'numeric'})
const blank = { title:'', amount:'', category:CATEGORIES[0], date:today(), notes:'' }

function ExpenseModal({ initial, onClose, onSave }) {
  const [form,setForm] = useState(initial || blank)
  const [errors,setErrors] = useState({})
  const [saving,setSaving] = useState(false)
  const change = e => setForm({...form,[e.target.name]:e.target.value})
  const submit = async e => {
    e.preventDefault(); setSaving(true); setErrors({})
    try { await onSave(form); onClose() }
    catch(err) { setErrors(err.validationErrors || {form:err.message || 'Unable to save expense.'}) }
    finally { setSaving(false) }
  }
  return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
    <form className="modal" onSubmit={submit}>
      <div className="modal-head"><div><span className="eyebrow">{initial?.id?'UPDATE RECORD':'NEW RECORD'}</span><h2>{initial?.id?'Edit expense':'Add an expense'}</h2></div><button type="button" className="icon-btn" onClick={onClose}><X size={19}/></button></div>
      {errors.form&&<p className="error">{errors.form}</p>}
      <label>Description<input autoFocus name="title" value={form.title} onChange={change} placeholder="e.g. Weekly groceries"/>{errors.title&&<small className="error">{errors.title}</small>}</label>
      <div className="form-grid">
        <label>Amount (USD)<input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={change} placeholder="0.00"/>{errors.amount&&<small className="error">{errors.amount}</small>}</label>
        <label>Date<input name="date" type="date" value={form.date} onChange={change}/>{errors.date&&<small className="error">{errors.date}</small>}</label>
      </div>
      <label>Category<select name="category" value={form.category} onChange={change}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></label>
      <label>Notes <span className="muted">(optional)</span><textarea name="notes" rows="3" value={form.notes} onChange={change} placeholder="Add a note..."/></label>
      <div className="modal-actions"><button type="button" className="btn secondary" onClick={onClose}>Cancel</button><button className="btn primary" disabled={saving}>{saving?'Saving…':'Save expense'}</button></div>
    </form>
  </div>
}

function App() {
  const {expenses,loading,error,provider,switchProvider,add,update,remove} = useExpenses()
  const [month,setMonth] = useState(currentMonth())
  const [query,setQuery] = useState('')
  const [category,setCategory] = useState('All categories')
  const [modal,setModal] = useState(null)
  const [page,setPage] = useState('Overview')
  const summary = useMemo(()=>summarizeExpenses(expenses,month),[expenses,month])
  const previousMonth = useMemo(()=>{const d=new Date(`${month}-02T12:00:00`);d.setMonth(d.getMonth()-1);return d.toISOString().slice(0,7)},[month])
  const previousTotal = summarizeExpenses(expenses,previousMonth).total
  const delta = previousTotal ? ((summary.total-previousTotal)/previousTotal)*100 : null
  const filtered = expenses.filter(e=>(category==='All categories'||e.category===category) && `${e.title} ${e.category} ${e.notes}`.toLowerCase().includes(query.toLowerCase()))
  const exportCsv = () => {
    const rows=[['Description','Amount','Category','Date','Notes'],...expenses.map(e=>[e.title,e.amount,e.category,e.date,e.notes])]
    const csv=rows.map(row=>row.map(v=>`"${String(v??'').replaceAll('"','""')}"`).join(',')).join('\n')
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='spendwise-expenses.csv';a.click();URL.revokeObjectURL(url)
  }
  const recent = [...expenses].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5)
  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark"><Wallet size={21}/></span><span>spendwise<span className="brand-light">360</span><small>PERSONAL FINANCE INTELLIGENCE</small></span></a>
      <div className="nav-label">WORKSPACE</div>
      {['Overview','Transactions','Insights','Settings'].map((item,i)=><button key={item} onClick={()=>setPage(item)} className={`nav-item ${page===item?'active':''}`}>{[<LayoutDashboard/>,<CreditCard/>,<ChartNoAxesCombined/>,<Settings2/>][i]}{item}</button>)}
      <div className="sidebar-bottom"><div className="secure-dot"/><div><strong>Your data stays yours</strong><small>Stored securely in this browser</small></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="eyebrow">PERSONAL FINANCE / {page.toUpperCase()}</span><h1>{page==='Overview'?'Financial overview':page}</h1></div><div className="top-actions"><button className="btn secondary" onClick={exportCsv}><Download size={16}/> Export CSV</button><button className="btn primary" onClick={()=>setModal({})}><Plus size={17}/> Add expense</button></div></header>
      {error&&<div className="notice error">{error}</div>}
      {page==='Settings'?<section className="panel settings-panel"><div className="section-heading"><div><span className="eyebrow">PERSISTENCE CONFIGURATION</span><h2>Storage provider</h2><p>Switching providers copies your current expense records before changing the active adapter.</p></div><Database/></div><div className="storage-options"><button className={provider==='localstorage'?'selected':''} onClick={()=>switchProvider('localstorage')}><strong>localStorage</strong><small>Simple browser key-value storage</small>{provider==='localstorage'&&<span>ACTIVE</span>}</button><button className={provider==='indexeddb'?'selected':''} onClick={()=>switchProvider('indexeddb')}><strong>IndexedDB</strong><small>Structured browser database</small>{provider==='indexeddb'&&<span>ACTIVE</span>}</button></div><p className="muted">Storage preference: {provider}. No account or remote server is used.</p></section>
      : page==='Insights'?<><section className="panel"><div className="section-heading"><div><span className="eyebrow">SPENDING BREAKDOWN</span><h2>Category insights</h2></div><input className="month-input" type="month" value={month} onChange={e=>setMonth(e.target.value)}/></div><div className="insight-list">{summary.byCategory.map(row=><div className="insight-row" key={row.category}><span className="dot" style={{background:CATEGORY_COLORS[row.category]}}/><span>{row.category}</span><strong>{money(row.amount)}</strong><div className="bar"><i style={{width:`${summary.total?row.amount/summary.total*100:0}%`,background:CATEGORY_COLORS[row.category]}}/></div></div>)}{!summary.count&&<p className="empty">No spending recorded for this month.</p>}</div></section></>
      : <><section className="month-row"><div className="month-select"><CalendarDays size={17}/><input aria-label="Report month" type="month" value={month} onChange={e=>setMonth(e.target.value)}/></div><span className="muted">{monthLabel(month)}</span></section>
      <section className="stats-grid">
        <article className="stat-card featured"><div className="stat-top"><span>Total spending</span><span className="stat-icon"><Wallet size={18}/></span></div><strong>{money(summary.total)}</strong><div className="stat-foot">{delta===null?'No previous-month comparison':<span className={delta>0?'negative':'positive'}>{delta>0?<ArrowUpRight size={14}/>:<ArrowDownRight size={14}/>} {Math.abs(delta).toFixed(1)}% vs previous month</span>}</div></article>
        <article className="stat-card"><div className="stat-top"><span>Transactions</span><span className="stat-icon blue"><Activity size={18}/></span></div><strong>{summary.count}</strong><div className="stat-foot">Recorded this month</div></article>
        <article className="stat-card"><div className="stat-top"><span>Average expense</span><span className="stat-icon purple"><ChartNoAxesCombined size={18}/></span></div><strong>{money(summary.count?summary.total/summary.count:0)}</strong><div className="stat-foot">Per transaction</div></article>
      </section>
      <section className="content-grid">
        <article className="panel chart-panel"><div className="section-heading"><div><span className="eyebrow">WHERE IT GOES</span><h2>Spending by category</h2></div><span className="subtle-pill">{summary.count} items</span></div>
          {summary.byCategory.length?<div className="chart-wrap"><ResponsiveContainer width="100%" height={230}><PieChart><Pie data={summary.byCategory} dataKey="amount" nameKey="category" innerRadius={66} outerRadius={94} paddingAngle={3}>{summary.byCategory.map(x=><Cell key={x.category} fill={CATEGORY_COLORS[x.category]||'#94a3b8'}/>)}</Pie><Tooltip formatter={v=>money(v)}/></PieChart></ResponsiveContainer><div className="legend">{summary.byCategory.slice(0,5).map(x=><div key={x.category}><i style={{background:CATEGORY_COLORS[x.category]}}/><span>{x.category}</span><strong>{money(x.amount)}</strong></div>)}</div></div>:<div className="empty-chart"><Sparkles size={25}/><strong>Your insights start here</strong><span>Add an expense to see your spending breakdown.</span></div>}
        </article>
        <article className="panel recent-panel"><div className="section-heading"><div><span className="eyebrow">LATEST ACTIVITY</span><h2>Recent expenses</h2></div><button className="text-btn" onClick={()=>setPage('Transactions')}>View all</button></div>
          {recent.length?recent.map(e=><div className="recent-row" key={e.id}><span className="category-icon" style={{background:`${CATEGORY_COLORS[e.category]}22`,color:CATEGORY_COLORS[e.category]}}>{e.category.slice(0,1)}</span><div className="recent-info"><strong>{e.title}</strong><small>{e.category} · {e.date}</small></div><b>{money(e.amount)}</b></div>):<div className="empty">No expenses yet. Add your first expense.</div>}
        </article>
      </section>
      <section className="panel transactions-panel"><div className="section-heading"><div><span className="eyebrow">YOUR RECORDS</span><h2>{page==='Transactions'?'All transactions':'Expense transactions'}</h2></div><span className="subtle-pill">{filtered.length} records</span></div>
        <div className="table-tools"><div className="search-box"><Search size={16}/><input placeholder="Search expenses..." value={query} onChange={e=>setQuery(e.target.value)}/></div><select value={category} onChange={e=>setCategory(e.target.value)}><option>All categories</option>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></div>
        <div className="table-scroll"><table><thead><tr><th>DESCRIPTION</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th><th>ACTIONS</th></tr></thead><tbody>{filtered.map(e=><tr key={e.id}><td><strong>{e.title}</strong>{e.notes&&<small>{e.notes}</small>}</td><td><span className="category-tag"><i style={{background:CATEGORY_COLORS[e.category]}}/>{e.category}</span></td><td>{e.date}</td><td className="amount">{money(e.amount)}</td><td><div className="row-actions"><button aria-label={`Edit ${e.title}`} onClick={()=>setModal(e)}><Pencil size={15}/></button><button aria-label={`Delete ${e.title}`} onClick={async()=>{if(window.confirm(`Delete "${e.title}"?`))await remove(e.id)}}><Trash2 size={15}/></button></div></td></tr>)}</tbody></table>{loading?<div className="empty">Loading expenses…</div>:!filtered.length?<div className="empty">No matching expenses found.</div>:null}</div>
      </section></>}
      <footer>SpendWise 360 <span>·</span> Adaptive personal finance intelligence <span>·</span> Data stored locally in your browser</footer>
    </main>
    {modal&&<ExpenseModal initial={modal.id?modal:null} onClose={()=>setModal(null)} onSave={input=>modal.id?update(modal.id,input):add(input)}/>}
  </div>
}
export default App