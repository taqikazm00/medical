import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { mapRows, servedStates } from '../data/locations'

const served = new Map(servedStates.map((state) => [state.code, state]))

/** U.S. tile map. Served states are buttons that show their details. */
export default function StateMap() {
  const [params] = useSearchParams()
  const asked = params.get('state') ?? ''
  const [chosen, setChosen] = useState<{ asked: string; code: string } | null>(null)
  // A footer link to another state wins over an earlier click on the map.
  const code = chosen?.asked === asked ? chosen.code : served.has(asked) ? asked : servedStates[0].code
  const state = served.get(code)!
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (asked) root.current?.scrollIntoView({ block: 'center' })
  }, [asked])

  return (
    <div className="locations-grid" ref={root}>
      <div className="tile-map" role="group" aria-label="States we serve">
        {mapRows.flatMap((row, y) => row.map((tile, x) => {
          if (tile === '..') return null
          const place = { gridColumn: x + 1, gridRow: y + 1 }
          const match = served.get(tile)
          return match ? (
            <button key={tile} type="button" style={place} aria-pressed={tile === code} aria-label={match.name} onClick={() => setChosen({ asked, code: tile })}>{tile}</button>
          ) : (
            <span key={tile} style={place} aria-hidden="true">{tile}</span>
          )
        }))}
      </div>
      <div className="state-card" aria-live="polite">
        <h3>{state.name}</h3>
        {state.headOffice && <p>Our head office is here.</p>}
        <dl>
          <div><dt>Medicaid program</dt><dd>{state.medicaid}</dd></div>
        </dl>
        <p className="state-note">Practice somewhere else in the U.S.? Ask us, since most of this work is done remotely.</p>
      </div>
    </div>
  )
}
