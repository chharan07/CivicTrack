import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { api } from '../services/api'
import { ClipboardList,Clock3,CheckCircle2,Plus,ArrowRight,MapPin } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import ComplaintTable from '../components/ComplaintTable'
export default function Dashboard(){
  const {user}=useAuth(),all=api.getComplaints()
  const mine=all.filter(x=>x.reporterId===user.id||x.reporter===user.name)
  const data=mine.length?mine:all.filter(x=>x.reporter==='Demo User').slice(0,2)
  return <div className="container page-container"><PageHeader eyebrow="YOUR SPACE" title={`Welcome, ${user.name.split(' ')[0]}`} description="Here's a snapshot of the reports and updates in your community." action={<Link to="/report" className="btn btn-primary"><Plus size={17}/> New report</Link>}/><div className="stats-grid"><StatCard icon={ClipboardList} label="Reports shown" value={data.length} note="Your recent activity"/><StatCard icon={Clock3} label="In progress" value={data.filter(x=>x.status==='In Progress').length} tone="orange" note="Being looked into"/><StatCard icon={CheckCircle2} label="Resolved" value={data.filter(x=>x.status==='Resolved').length} tone="green" note="Marked complete"/></div><div className="content-grid dashboard-grid"><section className="panel"><div className="panel-heading"><div><h2>Recent reports</h2><p>Your latest submitted issues</p></div><Link to="/complaints" className="text-link">View all <ArrowRight size={15}/></Link></div><ComplaintTable complaints={data.slice(0,5)}/></section><aside className="side-stack"><div className="help-card"><div className="feature-icon"><MapPin/></div><h3>Something needs attention?</h3><p>Help your community by reporting an issue with a clear location and description.</p><Link to="/report" className="btn btn-primary btn-full">Report an issue</Link></div><div className="tip-card"><strong>Quick tip</strong><p>Add a nearby landmark and a clear photo to help the team find the issue faster.</p></div></aside></div></div>
}
