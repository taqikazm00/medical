import ClaimJourney from '../components/ClaimJourney'
import ClosingCall from '../components/ClosingCall'
import DenialDecoder from '../components/DenialDecoder'
import Photo from '../components/Photo'
import ServiceIndex from '../components/ServiceIndex'
import Specialties from '../components/Specialties'
import StateMap from '../components/StateMap'
import { photos } from '../data/photos'
import { usePageMeta } from '../lib/usePageMeta'

const trustPoints = [
  { title: 'HIPAA-aligned approach', text: 'Privacy-conscious processes and careful handling of sensitive information, with specific safeguards confirmed for each engagement.' },
  { title: 'Built for U.S. practices', text: 'Support shaped around U.S. payer requirements and the way medical practices run day to day.' },
  { title: 'Reports you can read', text: 'You see what is in progress, what is stuck and what happens next, without having to ask.' },
]

export default function HomePage() {
  usePageMeta('Medical coding and billing support', 'Medical coding, billing follow-up and denial management for U.S. physician practices.')

  return (
    <>
      <section className="hero">
        <div className="hero-photo"><Photo photo={photos.hero} priority /></div>
        <div className="wrap hero-copy">
          <h1><span><span>You treat the patient.</span></span> <span><span>We follow the claim.</span></span></h1>
          <p>Medical coding, billing follow-up and denial management for U.S. practices, handled with the care you put into the visit.</p>
          <div className="actions">
            <button className="button" type="button" onClick={() => document.getElementById('claim')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
              See how a claim moves
            </button>
          </div>
        </div>
      </section>

      <ClaimJourney />

      <section className="services-section">
        <div className="wrap">
          <h2>Hand over one piece, or the whole cycle</h2>
          <ServiceIndex />
        </div>
      </section>

      <DenialDecoder />

      <section className="specialties">
        <div className="wrap">
          <h2>What we check first, by specialty</h2>
          <Specialties />
        </div>
      </section>

      <section className="trust">
        <div className="trust-photo"><Photo photo={photos.team} /></div>
        <div className="wrap trust-grid">
          <h2>What you can expect from us</h2>
          <dl>
            {trustPoints.map((point) => (
              <div key={point.title}><dt>{point.title}</dt><dd>{point.text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="locations">
        <div className="wrap">
          <h2>Where we work</h2>
          <StateMap />
        </div>
      </section>

      <ClosingCall title="Tell us what’s taking up your team’s time" text="We’ll start with a conversation about where your billing stands today." />
    </>
  )
}
