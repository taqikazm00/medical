import ClosingCall from '../components/ClosingCall'
import Faq from '../components/Faq'
import PageIntro from '../components/PageIntro'
import { photos } from '../data/photos'
import { usePageMeta } from '../lib/usePageMeta'

export default function FaqPage() {
  usePageMeta('Common questions', 'Answers about cost, software, patient information and getting started with Keystone Health Revenue.')
  return (
    <>
      <PageIntro title="Common questions" lead="What practices usually want to know before they hand over any billing work." photo={photos.handover} />
      <section className="faq-section"><div className="wrap"><Faq /></div></section>
      <ClosingCall title="Still have a question?" text="Ask us directly and a person will reply." />
    </>
  )
}
