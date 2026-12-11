import { MapPin, LocateFixed } from 'lucide-react'
export default function LocationPicker({location,setLocation,coordinates,setCoordinates}){
  const useGPS=()=>{
    if(!navigator.geolocation){setLocation('Location is not supported by this browser');return}
    navigator.geolocation.getCurrentPosition(pos=>{
      const latitude=Number(pos.coords.latitude.toFixed(6)),longitude=Number(pos.coords.longitude.toFixed(6))
      setCoordinates({latitude,longitude});setLocation(`GPS location (${latitude}, ${longitude})`)
    },err=>{
      const msg={1:'Location permission denied. Enter the location manually.',2:'Location unavailable. Enter it manually.',3:'Location request timed out. Try again or enter it manually.'}
      setLocation(msg[err.code]||'Could not get location. Enter it manually.')
    },{enableHighAccuracy:true,timeout:10000,maximumAge:60000})
  }
  return <div className="location-field"><label htmlFor="location">Issue location *</label><div className="location-input-row"><MapPin size={18}/><input id="location" value={location} onChange={e=>{setLocation(e.target.value);setCoordinates(null)}} placeholder="Area, building or landmark" required/><button type="button" className="btn btn-outline btn-small location-button" onClick={useGPS}><LocateFixed size={15}/> Use GPS</button></div><small className="field-hint">GPS is requested only when you click Use GPS. You can type a location instead.</small>{coordinates&&<small className="success-text">Coordinates captured: {coordinates.latitude}, {coordinates.longitude}</small>}</div>
}
