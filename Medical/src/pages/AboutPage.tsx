import ClosingCall from '../components/ClosingCall'
import PageIntro from '../components/PageIntro'
import Photo from '../components/Photo'
import { photos } from '../data/photos'
import { usePageMeta } from '../lib/usePageMeta'

const storyPhoto = { ...photos.call, art: 'arches' as const }

const values = [
  { title: 'Get the details right', text: 'We look past the code to the documentation and workflow around it, and review our work before it leaves us.' },
  { title: 'Work as one team', text: 'You get clear updates and useful answers without extra noise in your day.' },
  { title: 'Be straightforward', text: 'We handle sensitive work responsibly and tell you plainly what we see, including when the fix is on our side.' },
  { title: 'Fit the practice', text: 'We shape the service around how your office runs, not a standard playbook.' },
]

export default function AboutPage() {
  usePageMeta('About', 'Keystone Health Revenue brings care and clarity to medical coding and revenue cycle work.')

  return (
    <>
      <PageIntro title="Behind every claim is a person" lead="Healthcare is personal. The paperwork that supports it deserves the same sense of responsibility." photo={photos.visit} />
      <section className="story">
        <div className="wrap story-grid">
          <div className="keystone-photo"><Photo photo={storyPhoto} sizes="(max-width: 860px) 100vw, 50vw" /></div>
          <div>
            <h2>What a keystone does</h2>
            <p>A keystone is the wedge at the top of an arch. It is a small piece, and it holds the others in place.</p>
            <p>Billing does the same job in a medical practice. Keystone Health Revenue was created to bring clarity and care to coding and revenue cycle work, so practices can reduce friction, strengthen everyday habits and give their teams more room for patients.</p>
          </div>
        </div>
      </section>
      <section className="values">
        <div className="wrap">
          <h2>How we work</h2>
          <dl>{values.map((value) => <div key={value.title}><dt>{value.title}</dt><dd>{value.text}</dd></div>)}</dl>
        </div>
      </section>
      <ClosingCall title="Let’s talk about your practice" text="No pressure. Just a conversation about where your practice is today." />
    </>
  )
}
