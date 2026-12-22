import { useState, type KeyboardEvent } from 'react'
import { denials } from '../data/denials'


export default function DenialDecoder() {
  const [active, setActive] = useState(0)
  const denial = denials[active]

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const move = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!move) return
    const next = (active + move + denials.length) % denials.length
    setActive(next)
    event.currentTarget.querySelectorAll('button')[next]?.focus()
  }

  return (
    <section className="decoder">
      <div className="wrap">
        <h2>What is the payer actually telling you?</h2>
        <p className="decoder-lead">Three denial codes practices see often, in plain English. Pick one.</p>
        <div className="codes" role="tablist" aria-label="Denial codes" onKeyDown={onKeyDown}>
          {denials.map((item, index) => (
            <button key={item.code} id={`tab-${item.code}`} role="tab" type="button" aria-selected={index === active} aria-controls="denial-panel" tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)}>
              {item.code}
            </button>
          ))}
        </div>
        <div className="slip" id="denial-panel" role="tabpanel" aria-labelledby={`tab-${denial.code}`}>
          <div key={denial.code} className="slip-inner">
            <div><h3>{denial.plain}</h3><p>{denial.detail}</p></div>
            <div className="slip-next"><h4>What to do next</h4><p>{denial.next}</p></div>
          </div>
        </div>
        <p className="decoder-foot">
          Payer rules vary, so always check the full remittance.
        </p>
      </div>
    </section>
  )
}
