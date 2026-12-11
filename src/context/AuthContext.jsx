import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../services/api'
const AuthContext=createContext(null)
const SESSION='civictrack_session'
const demos=[
  {id:'demo-user',name:'Demo User',email:'user@civictrack.demo',password:'Civic123!',role:'user'},
  {id:'demo-admin',name:'CivicTrack Admin',email:'admin@civictrack.demo',password:'Admin123!',role:'admin'}
]
export function AuthProvider({children}) {
  const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem(SESSION))}catch{return null}})
  useEffect(()=>{if(user)localStorage.setItem(SESSION,JSON.stringify(user));else localStorage.removeItem(SESSION)},[user])
  const login=(email,password)=>{
    const found=[...demos,...api.getUsers()].find(x=>x.email.toLowerCase()===email.toLowerCase()&&x.password===password)
    if(!found)throw new Error('Email or password is incorrect.')
    const safe={id:found.id,name:found.name,email:found.email,role:found.role||'user'};setUser(safe);return safe
  }
  const register=({name,email,password})=>{
    if([...demos,...api.getUsers()].some(x=>x.email.toLowerCase()===email.toLowerCase()))throw new Error('An account with this email already exists.')
    const saved=api.saveUser({id:crypto.randomUUID(),name,email,password,role:'user'})
    const safe={id:saved.id,name:saved.name,email:saved.email,role:'user'};setUser(safe);return safe
  }
  const logout=()=>setUser(null)
  const value=useMemo(()=>({user,login,register,logout}),[user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
export function useAuth(){const value=useContext(AuthContext);if(!value)throw new Error('useAuth must be inside AuthProvider');return value}
