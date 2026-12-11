import { seedComplaints } from '../data/seed'
const CKEY = 'civictrack_complaints'
const UKEY = 'civictrack_users'
const read = (key, fallback) => { try { const value=localStorage.getItem(key); return value ? JSON.parse(value) : fallback } catch { return fallback } }
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value))

export const api = {
  getUsers: () => read(UKEY, []),
  saveUser(user) { const users=this.getUsers(); users.push(user); write(UKEY, users); return user },
  getComplaints() { const current=read(CKEY, null); if (current) return current; write(CKEY, seedComplaints); return seedComplaints },
  createComplaint(item) {
    const created={...item, id:`CT-${Date.now().toString().slice(-7)}`, status:'Submitted', priority:'Medium', createdAt:new Date().toISOString()}
    write(CKEY, [created, ...this.getComplaints()]); return created
  },
  updateComplaint(id, updates) {
    const updated=this.getComplaints().map(item => item.id===id ? {...item,...updates} : item)
    write(CKEY, updated); return updated
  }
}
// Replace these local demo methods with fetch() calls to the FastAPI backend later.
// Never put database passwords or secret keys in frontend code.
