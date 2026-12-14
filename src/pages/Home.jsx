
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  MapPinned,
  Camera,
  ClipboardCheck,
  ShieldCheck,
  Users,
  CheckCircle2
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Home.css'

export default function Home() {
  const { user } = useAuth()

  const actionLink = user ? '/report' : '/register'
  const actionText = user ? 'Report an issue' : 'Get started'

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="live-dot"></span>
              BUILDING BETTER COMMUNITIES
            </p>

            <h1>
              Your city.
              <br />
              Your voice.
              <br />
              <span>Our responsibility.</span>
            </h1>

            <p className="hero-description">
              CivicTrack helps citizens report local problems,
              track their complaints and work together to build
              cleaner, safer and better communities.
            </p>

            <div className="hero-actions">
              <Link to={actionLink} className="btn btn-primary btn-large">
                {actionText}
                <ArrowRight size={18} />
              </Link>

              <a href="#how-it-works" className="btn btn-outline btn-large">
                Explore platform
              </a>
            </div>

            <div className="hero-proof">
              <ShieldCheck size={18} />
              <span>Transparent reporting. Accountable action.</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-top">
              <span className="visual-dot"></span>
              <span className="visual-label">COMMUNITY LIVE MAP</span>
            </div>

            <div className="mini-map">
              <div className="map-road road-one"></div>
              <div className="map-road road-two"></div>
              <div className="map-road road-three"></div>

              <span className="map-pin pin-one">
                <MapPinned size={24} />
              </span>
              <span className="map-pin pin-two">
                <MapPinned size={24} />
              </span>
              <span className="map-pin pin-three">
                <MapPinned size={24} />
              </span>
            </div>

            <div className="map-caption">
              <span>Community reports</span>
              <span className="tiny-status">Live tracking</span>
            </div>

            <div className="floating-report">
              <Camera size={20} />
              <div>
                <strong>Issue reported</strong>
                <p>New community complaint</p>
              </div>
            </div>

            <div className="floating-check">
              <CheckCircle2 size={20} />
              <span>Track your complaint</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">SIMPLE PROCESS</p>
            <h2>How CivicTrack works</h2>
            <p>
              Three simple steps to make your neighbourhood better.
            </p>
          </div>

          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <div className="feature-icon">
                <Camera size={25} />
              </div>
              <h3>Report an issue</h3>
              <p>
                Report problems like potholes, garbage,
                damaged roads and public safety issues.
              </p>
            </article>

            <article className="step-card">
              <span className="step-number">02</span>
              <div className="feature-icon">
                <ClipboardCheck size={25} />
              </div>
              <h3>Track progress</h3>
              <p>
                Follow your complaint and stay updated
                on its current status.
              </p>
            </article>

            <article className="step-card">
              <span className="step-number">03</span>
              <div className="feature-icon">
                <CheckCircle2 size={25} />
              </div>
              <h3>See the change</h3>
              <p>
                Stay informed as authorities review
                and resolve reported issues.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section soft-section" id="about">
        <div className="container about-grid">
          <div>
            <p className="eyebrow">WHY CIVICTRACK?</p>
            <h2>Small reports can create big changes.</h2>
            <p className="muted-copy">
              CivicTrack connects citizens and administrators
              through a transparent platform for reporting
              and managing community issues.
            </p>

            <Link to={actionLink} className="text-link">
              {actionText} <ArrowRight size={17} />
            </Link>
          </div>

          <div className="benefit-list">
            <div>
              <ShieldCheck size={23} />
              <span>Transparent complaint management</span>
            </div>
            <div>
              <MapPinned size={23} />
              <span>Location-based issue reporting</span>
            </div>
            <div>
              <Users size={23} />
              <span>Better citizen participation</span>
            </div>
            <div>
              <CheckCircle2 size={23} />
              <span>Trackable complaint status</span>
            </div>
          </div>
        </div>
      </section>

      {!user && (
        <section className="cta-section">
          <div className="container cta-inner">
            <div>
              <h2>Be part of the change.</h2>
              <p>Join CivicTrack and help improve your community.</p>
            </div>

            <Link to="/register" className="btn btn-white">
              Create an account <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      )}
    </>
  )
}
