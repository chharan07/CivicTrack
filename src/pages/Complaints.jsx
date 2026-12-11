import { useMemo,useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Search,Filter } from 'lucide-react'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
import PageHeader from '../components/PageHeader'
import ComplaintTable from '../components/ComplaintTable'
export default function Complaints(){
  const {user}=useAuth(),location=useLocation()
  const [query,setQuery]=useState(''),[status,setStatus]=useState('All')
  const all=api.getComplaints(),mine=all.filter(x=>x.reporterId===user.id||x.reporter===user.name)
  const visible=mine.length?mine:all.filter(x=>x.reporter==='Demo User').slice(0,2)
  const filtered=useMemo(()=>visible.filter(x=>(status==='All'||x.status===status)&&`${x.title} ${x.id} ${x.location}`.toLowerCase().includes(query.toLowerCase())),[visible,status,query])
  return <div className="container page-container"><PageHeader eyebrow="REPORT HISTORY" title="My complaints" description="Review the issues you've reported and follow their latest status."/>{location.state?.success&&<div className="alert alert-success">Your report was submitted successfully.</div>}<section className="panel"><div className="filter-bar"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search reports..."/></div><div className="select-filter"><Filter size={16}/><select value={status} onChange={e=>setStatus(e.target.value)}><option>All</option><option>Submitted</option><option>In Progress</option><option>Resolved</option></select></div></div><ComplaintTable complaints={filtered}/></section></div>
}
