import { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { MapPin } from 'lucide-react'
export default function Register(){
  const {register}=useAuth(),navigate=useNavigate()
  const [form,setForm]=useState({name:'',email:'',password:'',confirm:''}),[error,setError]=useState('')
  const update=e=>setForm({...form,[e.target.name]:e.target.value})
  const submit=e=>{e.preventDefault();setError('');if(form.password.length<8)return setError('Password must contain at least 8 characters.');if(form.password!==form.confirm)return setError('Passwords do not match.');try{register(form);navigate('/dashboard')}catch(err){setError(err.message)}}
  return <section className="auth-section"><div className="auth-card"><div className="auth-brand"><span className="brand-icon"><MapPin/></span></div><span className="eyebrow">JOIN THE COMMUNITY</span><h1>Create your account</h1><p className="muted-copy">A few details and you're ready to raise your first report.</p>{error&&<div className="alert alert-error">{error}</div>}<form onSubmit={submit} className="form-stack"><div className="form-field"><label>Full name</label><input name="name" value={form.name} onChange={update} placeholder="Your name" required minLength="2"/></div><div className="form-field"><label>Email address</label><input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required/></div><div className="form-field"><label>Password</label><input name="password" type="password" value={form.password} onChange={update} placeholder="At least 8 characters" required/></div><div className="form-field"><label>Confirm password</label><input name="confirm" type="password" value={form.confirm} onChange={update} placeholder="Re-enter password" required/></div><button className="btn btn-primary btn-full">Create account</button></form><p className="auth-switch">Already registered? <Link to="/login">Log in</Link></p><p className="secure-note">Location is optional and requested only when you choose GPS on the report form.</p></div></section>
}
