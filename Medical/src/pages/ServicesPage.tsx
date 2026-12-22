import ClosingCall from '../components/ClosingCall'
import PageIntro from '../components/PageIntro'
import ServiceIndex from '../components/ServiceIndex'
import { photos } from '../data/photos'
import { usePageMeta } from '../lib/usePageMeta'

export default function ServicesPage() {
  usePageMeta('Services', 'Coding, revenue cycle, denial, credentialing, documentation and review support for medical practices.')

  return (
    <>
      <PageIntro title="The work behind getting paid" lead="Six services you can take on their own or together, scoped to your systems, your specialties and your team." photo={photos.team} />
      <section className="services-section"><div className="wrap"><ServiceIndex /></div></section>
      <section className="process">
        <div className="wrap">
          <h2>How we get started</h2>
          <ol>
            <li><h3>We listen</h3><p>We learn how your team works, which specialties you cover and what needs attention first.</p></li>
            <li><h3>We agree on a plan</h3><p>Together we set the scope and a practical way to measure progress.</p></li>
            <li><h3>We work alongside you</h3><p>We share regular updates and adjust as your needs change.</p></li>
          </ol>
        </div>
      </section>
      <ClosingCall title="Not sure which service fits?" text="Describe the problem and we’ll suggest a sensible place to start." />
    </>
  )
}
