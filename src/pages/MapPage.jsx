
import { useEffect, useMemo, useState } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from 'react-leaflet'
import L from 'leaflet'
import {
  MapPin,
  Navigation,
  RefreshCw,
  LocateFixed,
  AlertCircle,
  Layers,
  Crosshair
} from 'lucide-react'

import { api } from '../services/api'
import { useLocationTracking } from '../context/LocationContext'
import './MapPage.css'
import 'leaflet/dist/leaflet.css'

const markerIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

const liveIcon = new L.DivIcon({
  className: 'live-location-marker',
  html: '<div class="live-marker-dot"></div>',
  iconSize: [26, 26],
  iconAnchor: [13, 13]
})

function MapController({ position, locateSignal }) {
  const map = useMap()

  useEffect(() => {
    if (position && locateSignal > 0) {
      map.flyTo(
        [position.latitude, position.longitude],
        17,
        { duration: 1.2 }
      )
    }
  }, [position, locateSignal, map])

  return null
}

export default function MapPage() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [locateSignal, setLocateSignal] = useState(0)

  const {
    position,
    accuracy,
    tracking,
    error: gpsError
  } = useLocationTracking()

  const loadReports = async () => {
    try {
      setLoading(true)
      setError('')

      const data = await api.getComplaints()

      const complaintList = Array.isArray(data)
        ? data
        : data?.complaints || []

      setReports(
        complaintList.filter(item =>
          item.latitude !== null &&
          item.latitude !== undefined &&
          item.longitude !== null &&
          item.longitude !== undefined &&
          Number.isFinite(Number(item.latitude)) &&
          Number.isFinite(Number(item.longitude))
        )
      )
    } catch (err) {
      setError(err.message || 'Could not load map reports.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadReports()
  }, [])

  const center = useMemo(() => {
    if (position) {
      return [position.latitude, position.longitude]
    }

    if (reports.length) {
      return [
        Number(reports[0].latitude),
        Number(reports[0].longitude)
      ]
    }

    return [17.6868, 83.2185]
  }, [position, reports])

  const locateMe = () => {
    if (position) {
      setLocateSignal(value => value + 1)
    }
  }

  return (
    <main className="map-page">
      <section className="map-heading">
        <div>
          <span className="map-eyebrow">CIVICTRACK / COMMUNITY</span>
          <h1>Community Issue Map</h1>
          <p>
            Explore reported civic issues and see where they are happening.
          </p>
        </div>

        <button className="map-refresh-btn" onClick={loadReports} disabled={loading}>
          <RefreshCw size={17} className={loading ? 'map-spinning' : ''} />
          Refresh Reports
        </button>
      </section>

      <section className="map-stats">
        <div className="map-stat-card">
          <div className="map-stat-icon blue">
            <MapPin size={22} />
          </div>
          <div>
            <small>Mapped Reports</small>
            <h2>{reports.length}</h2>
          </div>
        </div>

        <div className="map-stat-card">
          <div className="map-stat-icon green">
            <Navigation size={22} />
          </div>
          <div>
            <small>GPS Status</small>
            <h2>{tracking ? 'Active' : 'Inactive'}</h2>
          </div>
        </div>

        <div className="map-stat-card">
          <div className="map-stat-icon purple">
            <Crosshair size={22} />
          </div>
          <div>
            <small>GPS Accuracy</small>
            <h2>{position ? `${Math.round(accuracy || 0)} m` : '—'}</h2>
          </div>
        </div>
      </section>

      <section className="map-workspace">
        <div className="map-toolbar">
          <div className="map-toolbar-heading">
            <div className="map-toolbar-icon">
              <Layers size={21} />
            </div>
            <div>
              <h2>Live Map View</h2>
              <p>Explore complaint locations around you.</p>
            </div>
          </div>

          <button
            className="map-locate-btn"
            onClick={locateMe}
            disabled={!position}
            title={!position ? 'Waiting for GPS location' : 'Locate me'}
          >
            <LocateFixed size={18} />
            Locate Me
          </button>
        </div>

        {gpsError && (
          <div className="map-alert">
            <AlertCircle size={18} />
            {gpsError}
          </div>
        )}

        {error && (
          <div className="map-alert">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        <div className="map-legend">
          <span><i className="legend-blue" /> Your Location</span>
          <span><i className="legend-red" /> Reported Issues</span>
          <span className="map-live-label">
            <span className={tracking ? 'map-live-dot' : 'map-inactive-dot'} />
            {tracking ? 'GPS LIVE' : 'GPS WAITING'}
          </span>
        </div>

        {loading ? (
          <div className="map-loading">
            <RefreshCw size={28} className="map-spinning" />
            <p>Loading community map...</p>
          </div>
        ) : (
          <div className="map-canvas">
            <MapContainer
              center={center}
              zoom={14}
              scrollWheelZoom
              className="leaflet-map"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <MapController
                position={position}
                locateSignal={locateSignal}
              />

              {reports.map(item => (
                <Marker
                  key={item.id}
                  position={[
                    Number(item.latitude),
                    Number(item.longitude)
                  ]}
                  icon={markerIcon}
                >
                  <Popup>
                    <strong>{item.title}</strong>
                    <br />
                    {item.location}
                    <br />
                    Category: {item.category}
                    <br />
                    Status: {item.status}
                  </Popup>
                </Marker>
              ))}

              {position && (
                <Marker
                  position={[position.latitude, position.longitude]}
                  icon={liveIcon}
                  zIndexOffset={1000}
                >
                  <Popup>
                    <strong>Your Current Location</strong>
                    <br />
                    GPS accuracy: {Math.round(accuracy || 0)} metres
                  </Popup>
                </Marker>
              )}
            </MapContainer>
          </div>
        )}
      </section>

      <div className="map-footer-note">
        <ShieldCheckIcon />
        <p>
          Your live location is displayed in your browser while tracking is
          active. GPS history is not automatically stored in the database.
        </p>
      </div>
    </main>
  )
}

function ShieldCheckIcon() {
  return <Navigation size={18} />
}
