import { Link } from 'react-router-dom'
import { usePageSeo } from '../hooks'

export default function NotFound() {
  usePageSeo('404', { noindex: true })
  return (
    <div className="container-x section text-center"><p className="eyebrow">404</p><h1 className="t-display">Page not found</h1><p className="t-lead mx-auto mt-4">That page does not exist.</p><Link to="/" className="btn btn-primary mt-8">Back to home</Link></div>
  )
}
