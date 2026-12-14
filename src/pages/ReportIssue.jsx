
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Camera,
  MapPin,
  FileText,
  Send,
  Upload,
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

import { api } from '../services/api'
import LocationPicker from '../components/LocationPicker'
import './ReportIssue.css'

export default function ReportIssue() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    category: '',
    description: '',
    location: '',
    latitude: '',
    longitude: ''
  })

  const [photo, setPhoto] = useState(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: value
    }))
  }

  const handlePhoto = (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5 MB.')
      return
    }

    if (preview) URL.revokeObjectURL(preview)

    setError('')
    setPhoto(file)
    setPreview(URL.createObjectURL(file))
  }

  const removePhoto = () => {
    if (preview) URL.revokeObjectURL(preview)

    setPhoto(null)
    setPreview('')
  }

  const handleLocation = (locationData) => {
    if (!locationData) return

    setForm(previous => ({
      ...previous,
      location: locationData.address || '',
      latitude: locationData.latitude ?? '',
      longitude: locationData.longitude ?? ''
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (
      !form.title.trim() ||
      !form.category ||
      !form.description.trim() ||
      !form.location.trim()
    ) {
      setError('Please fill in all required fields.')
      return
    }

    try {
      setLoading(true)

      await api.createComplaint({
        title: form.title.trim(),
        category: form.category,
        description: form.description.trim(),
        location: form.location.trim(),
        latitude: form.latitude === '' ? null : Number(form.latitude),
        longitude: form.longitude === '' ? null : Number(form.longitude)
      })

      setSuccess(true)
    } catch (err) {
      setError(err.message || 'Unable to submit your complaint.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <main className="report-page">
        <section className="report-success-card">
          <div className="report-success-icon">
            <CheckCircle size={48} />
          </div>

          <h1>Complaint Submitted!</h1>

          <p>
            Thank you for speaking up. Your complaint has been
            successfully submitted and is now ready for review.
          </p>

          <button onClick={() => navigate('/complaints')}>
            Track My Complaint
          </button>

          <button
            className="report-secondary-btn"
            onClick={() => navigate('/dashboard')}
          >
            Back to Dashboard
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="report-page">
      <section className="report-heading">
        <span className="report-eyebrow">
          CIVICTRACK / CITIZEN SERVICES
        </span>

        <h1>Report a Civic Issue</h1>

        <p>
          Help improve your community by reporting a problem in your area.
          Provide accurate details so authorities can take action.
        </p>
      </section>

      <div className="report-layout">
        <form
          className="report-form-card"
          onSubmit={handleSubmit}
        >
          <div className="report-form-title">
            <div className="report-form-icon">
              <FileText size={22} />
            </div>

            <div>
              <h2>Complaint Details</h2>
              <p>Fields marked with * are required.</p>
            </div>
          </div>

          {error && (
            <div className="report-alert">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <div className="report-field">
            <label htmlFor="title">Issue Title *</label>

            <input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Broken streetlight near main road"
              maxLength={120}
              required
            />
          </div>

          <div className="report-field">
            <label htmlFor="category">Issue Category *</label>

            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="">Select issue category</option>
              <option value="Roads">Roads & Potholes</option>
              <option value="Water">Water Supply</option>
              <option value="Electricity">Electricity</option>
              <option value="Sanitation">Sanitation & Garbage</option>
              <option value="Streetlights">Streetlights</option>
              <option value="Drainage">Drainage & Sewage</option>
              <option value="Public Safety">Public Safety</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="report-field">
            <label htmlFor="description">Description *</label>

            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the issue, its impact, and any useful details..."
              rows={5}
              maxLength={2000}
              required
            />

            <small>
              {form.description.length}/2000 characters
            </small>
          </div>

          <div className="report-location-picker">
            <LocationPicker
              onLocationSelect={handleLocation}
            />

            {form.latitude !== '' && form.longitude !== '' && (
              <p className="report-coordinates">
                <MapPin size={15} />
                Coordinates: {form.latitude}, {form.longitude}
              </p>
            )}
          </div>

          <div className="report-field">
            <label>Upload Supporting Photo</label>

            <p className="report-field-hint">
              Add a photo to help authorities understand the issue.
              Maximum 5 MB.
            </p>

            {!preview ? (
              <label className="report-upload-box">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhoto}
                  hidden
                />

                <Upload size={26} />
                <strong>Click to upload an image</strong>
                <span>PNG, JPG or JPEG</span>
              </label>
            ) : (
              <div className="report-preview">
                <img
                  src={preview}
                  alt="Complaint evidence preview"
                />

                <button
                  type="button"
                  onClick={removePhoto}
                >
                  <X size={18} />
                  Remove
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="report-submit-btn"
            disabled={loading}
          >
            <Send size={18} />
            {loading ? 'Submitting...' : 'Submit Complaint'}
          </button>

          <p className="report-privacy-note">
            Your complaint will be associated with your registered account.
          </p>
        </form>

        <aside className="report-info-card">
          <div className="report-info-icon">
            <Camera size={26} />
          </div>

          <h2>Make Your Report Count</h2>

          <p>
            Clear and accurate reports help civic authorities
            understand problems and respond effectively.
          </p>

          <div className="report-info-divider" />

          <h3>Before submitting</h3>

          <ul>
            <li>Provide a clear issue title.</li>
            <li>Select the correct category.</li>
            <li>Describe the problem accurately.</li>
            <li>Enter the correct location.</li>
            <li>Add a photo if available.</li>
          </ul>

          <div className="report-info-tip">
            <MapPin size={20} />

            <div>
              <strong>Location matters</strong>
              <p>
                Accurate location details help authorities find
                the issue faster.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}
