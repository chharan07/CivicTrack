import { useState } from 'react'
import { api } from '../services/api'
import { ClipboardList,Clock3,CheckCircle2,Users,RefreshCw } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
export default function Admin(){
  const [items,setItems]=useState(api.getComplaints())
  const refresh=()=>setItems(api.getComplaints())
  const update=(id,status)=>setItems(api.updateComplaint(id,{status}))
  return <div className="container page-container"><PageHeader eyebrow="ADMINISTRATION" title="Manage community reports" description="Review incoming reports and update their progress." action={<button className="btn btn-outline" onClick={refresh}><RefreshCw size={16}/> Refresh</button>}/><div className="stats-grid"><StatCard icon={ClipboardList} label="Total reports" value={items.length}/><StatCard icon={Clock3} label="Open reports" value={items.filter(x=>x.status!=='Resolved').length} tone="orange"/><StatCard icon={CheckCircle2} label="Resolved" value={items.filter(x=>x.status==='Resolved').length} tone="green"/><StatCard icon={Users} label="Categories" value={new Set(items.map(x=>x.category)).size} tone="purple"/></div><section className="panel"><div className="panel-heading"><div><h2>All complaints</h2><p>Update status as work progresses.</p></div></div><div className="table-wrap"><table><thead><tr><th>Complaint</th><th>Reporter</th><th>Location</th><th>Status</th><th>Update status</th></tr></thead><tbody>{items.map(item=><tr key={item.id}><td><strong>{item.title}</strong><small>{item.id} · {item.category}</small></td><td>{item.reporter||'Resident'}</td><td>{item.location}</td><td><StatusBadge status={item.status}/></td><td><select className="table-select" value={item.status} onChange={e=>update(item.id,e.target.value)}><option>Submitted</option><option>In Progress</option><option>Resolved</option></select></td></tr>)}</tbody></table></div></section><p className="field-hint">Demo admin access is shown on the login page. Real admin permissions must be enforced by the backend.</p></div>
}
