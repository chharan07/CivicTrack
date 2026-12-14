
import { useAuth } from '../context/AuthContext'
import {
  UserCircle,
  Mail,
  ShieldCheck,
  User,
  CalendarDays,
  LockKeyhole,
  MapPin,
  Settings,
  BadgeCheck
} from 'lucide-react'
import './Profile.css'

export default function Profile() {
  const { user } = useAuth()

  const name = user?.name || 'CivicTrack User'
  const email = user?.email || 'Not available'
  const role = user?.role || 'user'

  const initials = name
    .split(' ')
    .filter(Boolean)
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <main className="profile-page">
      <section className="profile-heading">
        <span className="profile-eyebrow">CIVICTRACK / ACCOUNT</span>
        <h1>My Profile</h1>
        <p>Manage your account information and view your membership details.</p>
      </section>

      <section className="profile-layout">
        <div className="profile-main-card">
          <div className="profile-cover">
            <span className="profile-cover-label">
              <BadgeCheck size={16} /> VERIFIED ACCOUNT HOLDER
            </span>
          </div>

          <div className="profile-identity">
            <div className="profile-avatar">
              {initials || <UserCircle size={42} />}
            </div>

            <div className="profile-identity-text">
              <h2>{name}</h2>
              <p>{role === 'admin' ? 'Administrator' : 'Community Member'}</p>
            </div>

            <span className="profile-role-badge">
              <ShieldCheck size={15} />
              {role.toUpperCase()}
            </span>
          </div>

          <div className="profile-divider" />

          <div className="profile-section-heading">
            <h3>Personal Information</h3>
            <p>Your registered CivicTrack account details.</p>
          </div>

          <div className="profile-information-grid">
            <div className="profile-information-item">
              <div className="profile-information-icon">
                <User size={19} />
              </div>
              <div>
                <small>Full Name</small>
                <strong>{name}</strong>
              </div>
            </div>

            <div className="profile-information-item">
              <div className="profile-information-icon">
                <Mail size={19} />
              </div>
              <div>
                <small>Email Address</small>
                <strong>{email}</strong>
              </div>
            </div>

            <div className="profile-information-item">
              <div className="profile-information-icon">
                <ShieldCheck size={19} />
              </div>
              <div>
                <small>Account Role</small>
                <strong>{role === 'admin' ? 'Administrator' : 'Citizen'}</strong>
              </div>
            </div>

            <div className="profile-information-item">
              <div className="profile-information-icon">
                <LockKeyhole size={19} />
              </div>
              <div>
                <small>Account Security</small>
                <strong>Protected Login</strong>
              </div>
            </div>
          </div>

          <div className="profile-notice">
            <ShieldCheck size={20} />
            <div>
              <strong>Your information is protected</strong>
              <p>
                Your account details are associated with your registered
                CivicTrack account.
              </p>
            </div>
          </div>
        </div>

        <aside className="profile-sidebar">
          <div className="profile-sidebar-icon">
            <Settings size={25} />
          </div>

          <h2>Account Overview</h2>
          <p>Here is a quick overview of your CivicTrack account.</p>

          <div className="profile-sidebar-divider" />

          <div className="profile-overview-row">
            <span>Account Status</span>
            <strong className="profile-active">
              <span /> Active
            </strong>
          </div>

          <div className="profile-overview-row">
            <span>Membership</span>
            <strong>Citizen</strong>
          </div>

          <div className="profile-overview-row">
            <span>Access Level</span>
            <strong>{role === 'admin' ? 'Admin' : 'Standard'}</strong>
          </div>

          <div className="profile-sidebar-tip">
            <CalendarDays size={19} />
            <div>
              <strong>Stay involved</strong>
              <p>
                Continue reporting local issues and tracking their progress.
              </p>
            </div>
          </div>
        </aside>
      </section>
    </main>
  )
}
