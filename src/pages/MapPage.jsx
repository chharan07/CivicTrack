import { useMemo } from 'react'
import { MapContainer,TileLayer,Marker,Popup } from 'react-leaflet'
import L from 'leaflet'
import { api } from '../services/api'
import PageHeader from '../components/PageHeader'
import { MapPin } from 'lucide-react'
const markerIcon=new L.Icon({iconUrl:'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',iconRetinaUrl:'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',shadowUrl:'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],shadowSize:[41,41]})
export default function MapPage(){
  const reports=useMemo(()=>api.getComplaints().filter(x=>Number.isFinite(x.latitude)&&Number.isFinite(x.longitude)),[])
  const center=reports.length?[reports[0].latitude,reports[0].longitude]:[17.6868,83.2185]
  return <div className="container page-container"><PageHeader eyebrow="COMMUNITY MAP" title="Explore reported issues" description="View reports that have shared geographical coordinates."/><div className="map-summary"><MapPin size={18}/><span><strong>{reports.length}</strong> mapped reports</span><span className="muted-copy">Only reports with coordinates appear here.</span></div><div className="map-panel"><MapContainer center={center} zoom={14} scrollWheelZoom className="leaflet-map"><TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>{reports.map(item=><Marker key={item.id} position={[item.latitude,item.longitude]} icon={markerIcon}><Popup><strong>{item.title}</strong><br/>{item.location}<br/>Status: {item.status}</Popup></Marker>)}</MapContainer></div><p className="field-hint map-note">Map tiles need an internet connection. This demo uses sample coordinates and reports saved in this browser.</p></div>
}
