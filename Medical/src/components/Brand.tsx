import { Link } from 'react-router-dom'
import { site } from '../data/site'

/** An arch with its keystone picked out: the wedge that holds the others in place. */
export default function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="brand" to="/" viewTransition onClick={onClick} aria-label={`${site.name} home`}>
      <svg viewBox="2 9 36 23" aria-hidden="true">
        <path fill="currentColor" d="M12.0 31.0L3.0 31.0A17 17 0 0 1 5.9 21.5L13.4 26.5A8 8 0 0 0 12.0 31.0ZM13.7 26.1L6.6 20.5A17 17 0 0 1 14.5 14.9L17.4 23.4A8 8 0 0 0 13.7 26.1ZM22.6 23.4L25.5 14.9A17 17 0 0 1 33.4 20.5L26.3 26.1A8 8 0 0 0 22.6 23.4ZM26.6 26.5L34.1 21.5A17 17 0 0 1 37.0 31.0L28.0 31.0A8 8 0 0 0 26.6 26.5Z" />
        <path className="brand-stone" d="M17.7 24.4L14.4 10.2L25.6 10.2L22.3 24.4Z" />
      </svg>
      <span>{site.shortName}<small>Health Revenue</small></span>
    </Link>
  )
}
