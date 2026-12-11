import { useAuth } from '../context/AuthContext'
import { UserCircle,Mail,ShieldCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
export default function Profile(){
  const {user}=useAuth()
  return <div className="container page-container narrow-container"><PageHeader eyebrow="ACCOUNT SETTINGS" title="My profile" description="Your CivicTrack account information."/><section className="panel profile-panel"><div className="profile-avatar"><UserCircle size={42}/></div><div className="profile-details"><h2>{user.name}</h2><p>{user.role==='admin'?'Administrator':'Community member'}</p></div><div className="profile-row"><Mail/><span><small>Email address</small><strong>{user.email}</strong></span></div><div className="profile-row"><ShieldCheck/><span><small>Account type</small><strong>{user.role}</strong></span></div><div className="info-note">This is a demo profile. Account editing will be connected to the backend during integration.</div></section></div>
}
