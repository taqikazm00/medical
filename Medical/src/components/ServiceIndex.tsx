import { useState } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../data/services'
import Photo from './Photo'

/** Service list with a photo that changes as each row is hovered or focused. */
export default function ServiceIndex() {
  const [active, setActive] = useState(0)

  return (
    <div className="service-index">
      <ul>
        {services.map((service, index) => (
          <li key={service.slug} className={index === active ? 'is-active' : ''}>
            <Link to={`/services/${service.slug}`} viewTransition onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)}>
              <span className="service-thumb"><Photo photo={service.photo} decorative sizes="120px" /></span>
              <span>
                <strong>{service.title}</strong>
                <span className="service-text">{service.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="service-stage" aria-hidden="true">
        {services.map((service, index) => (
          <div key={service.slug} className={index === active ? 'is-active' : ''}>
            <Photo photo={service.photo} decorative sizes="45vw" />
          </div>
        ))}
      </div>
    </div>
  )
}
