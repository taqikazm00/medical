import ClosingCall from '../components/ClosingCall'
import PageIntro from '../components/PageIntro'
import StateMap from '../components/StateMap'
import { photos } from '../data/photos'
import { usePageMeta } from '../lib/usePageMeta'

export default function LocationsPage() {
  usePageMeta('Locations', 'Where Keystone Health Revenue supports medical practices, with a head office in Mississippi.')
  return (
    <>
      <PageIntro title="Based in Mississippi" lead="We’re here for medical practices across the state." photo={photos.team} />
      <section className="locations"><div className="wrap"><StateMap /></div></section>
      <ClosingCall title="Practicing in another state?" text="Tell us where you are and which payers you bill most." />
    </>
  )
}
