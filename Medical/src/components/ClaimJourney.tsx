import { useEffect, useRef, useState } from 'react'
import ClaimSheet from './ClaimSheet'

const steps = [
  { title: 'Document', text: 'You see the patient and write the note. Everything on the claim has to trace back to it.' },
  { title: 'Code', text: 'We turn the note into diagnosis and procedure codes. If something is unclear, we ask you before we choose.' },
  { title: 'Check', text: 'The ECG on this claim isn’t linked to a diagnosis. A payer would likely send it back. Use the red box on the form to fix it.' },
  { title: 'Submit', text: 'With the missing link added, the claim goes to the payer and we watch its status.' },
  { title: 'Review', text: 'The payer’s answer comes back line by line. We read what was paid, what was adjusted and why.' },
  { title: 'Resolve', text: 'Payment is posted and the patient’s share is clear. If a claim is denied, this is where we correct or appeal it.' },
]

export default function ClaimJourney() {
  const [step, setStep] = useState(0)
  const [linkedByHand, setLinkedByHand] = useState(false)
  const items = useRef<(HTMLLIElement | null)[]>([])
  const linked = linkedByHand || step > 2

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setStep(Number((entry.target as HTMLElement).dataset.index))
      }),
      { rootMargin: window.innerWidth <= 860 ? '-88% 0px -11% 0px' : '-50% 0px -49% 0px' },
    )
    items.current.forEach((item) => item && observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="journey" id="claim">
      <div className="wrap journey-head">
        <h2>Follow one claim from the exam room to the bank</h2>
        <p>Scroll to move it along. One box on this form is wrong, and you can fix it.</p>
      </div>
      <div className="wrap journey-grid">
        <div className="journey-sticky"><ClaimSheet step={step} linked={linked} onLink={() => setLinkedByHand(true)} /></div>
        <ol className="journey-steps">
          {steps.map((item, index) => (
            <li key={item.title} data-index={index} ref={(node) => { items.current[index] = node }} className={index === step ? 'is-active' : ''}>
              <h3><span>{index + 1}</span>{item.title}</h3>
              <p>{index === 2 && linkedByHand ? 'Fixed. The ECG now points to hypertension, so the payer can see why it was done.' : item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
