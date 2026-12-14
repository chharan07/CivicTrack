
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container not-found">
      <span className="eyebrow">404 · PAGE NOT FOUND</span>

      <h1>We couldn't find that page.</h1>

      <p className="muted-copy">
        The page may have moved or the link may be incorrect.
      </p>

      <Link to="/" className="btn btn-primary">
        Back to home
      </Link>
    </div>
  )
}
