import ClosingCall from '../components/ClosingCall'
import PageIntro from '../components/PageIntro'
import Specialties from '../components/Specialties'
import { photos } from '../data/photos'
import { usePageMeta } from '../lib/usePageMeta'

export default function SpecialtiesPage() {
  usePageMeta('Specialties', 'Medical coding and billing support by specialty, including internal medicine, cardiology and pediatrics.')
  return (
    <>
      <PageIntro title="Every specialty gets denied differently" lead="So we don’t check every claim the same way. Here is what we look at first for each one." photo={photos.screen} />
      <section className="specialties"><div className="wrap"><Specialties /></div></section>
      <ClosingCall title="Don’t see your specialty?" text="Tell us what you practice and we’ll be honest about whether we’re the right fit." />
    </>
  )
}
