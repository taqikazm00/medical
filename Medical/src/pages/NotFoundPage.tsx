import { Link } from 'react-router-dom'
import { usePageMeta } from '../lib/usePageMeta'

export default function NotFoundPage() {
  usePageMeta('Page not found', 'This page does not exist.')
  return (
    <section className="not-found">
      <div className="wrap">
        <h1>This page isn’t on file</h1>
        <p>The address may have changed or been mistyped.</p>
        <Link className="button" to="/" viewTransition>Go to the home page</Link>
      </div>
    </section>
  )
}
