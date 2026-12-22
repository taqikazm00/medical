import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { servedStates } from '../data/locations'
import { services } from '../data/services'
import { site } from '../data/site'
import { specialties } from '../data/specialties'
import Brand from './Brand'

const year = new Date().getFullYear()
const social = Object.entries(site.social).filter(([, url]) => url)

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div>
          <Brand />
          <p>Medical coding and revenue cycle support for U.S. practices.</p>
        </div>
        <address>
          <span><MapPin size={20} aria-hidden="true" /><span><strong>Head office</strong>{site.address && <>{site.address}<br /></>}{site.location}</span></span>
          <span><Mail size={20} aria-hidden="true" /><span><strong>Email</strong><a href={`mailto:${site.email}`}>{site.email}</a></span></span>
          {site.phone && <span><Phone size={20} aria-hidden="true" /><span><strong>Phone</strong><a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>{site.phone}</a></span></span>}
          {site.hours && <span><Clock size={20} aria-hidden="true" /><span><strong>Hours</strong>{site.hours}</span></span>}
        </address>
      </div>
      <div className="wrap footer-grid">
        <nav aria-label="Services">
          <h2>Services</h2>
          {services.map((item) => <Link key={item.slug} to={`/services/${item.slug}`} viewTransition>{item.title}</Link>)}
        </nav>
        <nav aria-label="Specialties">
          <h2>Specialties</h2>
          {specialties.map((item) => <Link key={item.slug} to={`/specialties?focus=${item.slug}`} viewTransition>{item.name}</Link>)}
        </nav>
        <nav aria-label="Locations">
          <h2>Locations</h2>
          {servedStates.map((item) => <Link key={item.code} to={`/locations?state=${item.code}`} viewTransition>{item.name}</Link>)}
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <Link to="/about" viewTransition>About us</Link>
          <Link to="/faq" viewTransition>Common questions</Link>
          <Link to="/contact" viewTransition>Contact</Link>
          {social.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>)}
        </nav>
      </div>
      <div className="wrap footer-end">
        <span>© {year} {site.name}</span>
        <Link to="/privacy" viewTransition>Privacy policy</Link>
      </div>
    </footer>
  )
}
