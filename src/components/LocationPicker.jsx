
import { useState } from 'react'
import {
  MapPin,
  LocateFixed,
  Loader2,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

export default function LocationPicker({ onLocationSelect }) {
  const [location, setLocation] = useState('')
  const [coordinates, setCoordinates] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function updateLocation(address, latitude = null, longitude = null) {
    setLocation(address)

    const coords =
      latitude !== null && longitude !== null
        ? { latitude, longitude }
        : null

    setCoordinates(coords)

    onLocationSelect?.({
      address,
      latitude,
      longitude
    })
  }

  function useGPS() {
    setError('')

    if (!navigator.geolocation) {
      setError('Your browser does not support GPS location.')
      return
    }

    if (!window.isSecureContext) {
      setError('GPS requires HTTPS or localhost.')
      return
    }

    setLoading(true)

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = Number(position.coords.latitude.toFixed(6))
        const longitude = Number(position.coords.longitude.toFixed(6))

        const address = `GPS location (${latitude}, ${longitude})`

        updateLocation(address, latitude, longitude)
        setLoading(false)
      },
      (err) => {
        const messages = {
          1: 'Location permission denied. Allow location access in browser settings.',
          2: 'Location unavailable. Check your device location services.',
          3: 'GPS request timed out. Please try again.'
        }

        setError(
          messages[err.code] || 'Unable to get your current location.'
        )

        setLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0
      }
    )
  }

  return (
    <div className="location-field">
      <label htmlFor="gps-location">
        <MapPin size={16} />
        Issue Location *
      </label>

      <div className="location-input-row">
        <input
          id="gps-location"
          value={location}
          onChange={(event) => {
            updateLocation(event.target.value)
            setError('')
          }}
          placeholder="Enter area, street or landmark"
          required
        />

        <button
          type="button"
          className="btn btn-outline btn-small location-button"
          onClick={useGPS}
          disabled={loading}
        >
          {loading ? (
            <Loader2 size={16} className="gps-spinner" />
          ) : (
            <LocateFixed size={16} />
          )}

          {loading ? 'Locating...' : 'Use GPS'}
        </button>
      </div>

      <small className="field-hint">
        Enter your location manually or use GPS to capture your coordinates.
      </small>

      {error && (
        <small className="gps-error">
          <AlertCircle size={14} />
          {error}
        </small>
      )}

      {coordinates && (
        <small className="gps-success">
          <CheckCircle size={14} />
          GPS captured successfully: {coordinates.latitude}, {coordinates.longitude}
        </small>
      )}
    </div>
  )
}
