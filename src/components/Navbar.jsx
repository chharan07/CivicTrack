import { Link, NavLink, useNavigate } from 'react-router-dom'
import { MapPin, Menu, X, UserCircle, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
export default function Navbar(){
  const {user,logout}=useAuth();const [open,setOpen]=useState(false);const navigate=useNavigate()
  const close=()=>setOpen(false);const navClass=({isActive})=>`nav-link ${isActive?'active':''}`
  const signOut=()=>{logout();close();navigate('/')}
  return <header className="site-header"><div className="nav-container">
    <Link to="/" className="brand" onClick={close}><span className="brand-icon"><MapPin size={21}/></span><span>Civic<span>Track</span></span></Link>
    <button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
    <nav className={`nav-links ${open?'open':''}`}>
      <NavLink to="/" className={navClass} onClick={close}>Home</NavLink>
      <a href="/#how-it-works" className="nav-link" onClick={close}>How it works</a>
      {user?<><NavLink to="/dashboard" className={navClass} onClick={close}>Dashboard</NavLink><NavLink to="/report" className={navClass} onClick={close}>Report an issue</NavLink><NavLink to="/complaints" className={navClass} onClick={close}>My reports</NavLink><NavLink to="/map" className={navClass} onClick={close}>Map</NavLink>{user.role==='admin'&&<NavLink to="/admin" className={navClass} onClick={close}>Admin</NavLink>}<NavLink to="/profile" className={navClass} onClick={close}><UserCircle size={16}/> Profile</NavLink><button className="btn btn-outline btn-small" onClick={signOut}><LogOut size={15}/> Logout</button></>:<><a href="/#about" className="nav-link" onClick={close}>About</a><NavLink to="/login" className={navClass} onClick={close}>Login</NavLink><Link to="/register" className="btn btn-primary btn-small" onClick={close}>Get started</Link></>}
    </nav>
  </div></header>
}
