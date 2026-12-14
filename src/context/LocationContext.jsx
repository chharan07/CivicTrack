
import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react'

import { useAuth } from './AuthContext'

const LocationContext = createContext(null)

export function LocationProvider({ children }) {
  const { user } = useAuth()

  const [position, setPosition] = useState(null)
  const [accuracy, setAccuracy] = useState(null)
  const [tracking, setTracking] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) {
      setPosition(null)
      setAccuracy(null)
      setTracking(false)
      setError('')
      return
    }

    if (!navigator.geolocation) {
      setError('Your browser does not support location tracking.')
      return
    }

    setError('')

    const watchId = navigator.geolocation.watchPosition(
      (location) => {
        setPosition({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude
        })

        setAccuracy(location.coords.accuracy)
        setTracking(true)
        setError('')
      },
      (err) => {
        if (err.code === 1) {
          setError('Location permission denied. Enable location access in browser settings.')
        } else if (err.code === 2) {
          setError('Your current location is unavailable.')
        } else if (err.code === 3) {
          setError('Location request timed out. Trying again...')
        } else {
          setError('Unable to access your current location.')
        }

        if (err.code === 1 || err.code === 2) {
          setTracking(false)
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 20000
      }
    )

    return () => {
      navigator.geolocation.clearWatch(watchId)
    }
  }, [user?.id, user?.email])

  return (
    <LocationContext.Provider
      value={{ position, accuracy, tracking, error }}
    >
      {children}
    </LocationContext.Provider>
  )
}

export function useLocationTracking() {
  const context = useContext(LocationContext)

  if (!context) {
    throw new Error('useLocationTracking must be inside LocationProvider')
  }

  return context
}
