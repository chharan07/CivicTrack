import { useState } from 'react'
import { Link,useLocation,useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { MapPin,ShieldCheck } from 'lucide-react'
export default function Login(){
  const {login}=useAuth(),navigate=useNavigate(),location=useLocation()
  const [form,setForm]=useState({email:'',password:''}),[error,setError]=useState('')
  const submit=e=>{e.preventDefault();setError('');try{const user=login(form.email,form.password);navigate(user.role==='admin'?'/admin':(location.state?.from?.pathname||'/dashboard'))}catch(err){setError(err.message)}}
  return <section className="auth-section"><div className="auth-card"><div className="auth-brand"><span className="brand-icon"><MapPin/></span></div><span className="eyebrow">WELCOME BACK</span><h1>Log in to CivicTrack</h1><p className="muted-copy">Sign in to submit reports and follow their progress.</p>{error&&<div className="alert alert-error">{error}</div>}<form onSubmit={submit} className="form-stack"><div className="form-field"><label>Email address</label><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" required/></div><div className="form-field"><label>Password</label><input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Enter your password" required/></div><button className="btn btn-primary btn-full">Log in</button></form><p className="auth-switch">New to CivicTrack? <Link to="/register">Create an account</Link></p><div className="demo-box"><strong>Demo access</strong><span>User: user@civictrack.demo / Civic123!</span><span>Admin: admin@civictrack.demo / Admin123!</span></div><p className="secure-note"><ShieldCheck size={14}/> Demo sign-in is stored locally in this browser.</p></div></section>
}
