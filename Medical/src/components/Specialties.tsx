import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { specialties } from '../data/specialties'

export default function Specialties() {
  const [params] = useSearchParams()
  const picked = params.get('focus')

  useEffect(() => {
    if (picked) document.getElementById(picked)?.scrollIntoView({ block: 'center' })
  }, [picked])

  return (
    <dl className="specialty-grid">
      {specialties.map((item) => (
        <div key={item.slug} id={item.slug} className={item.slug === picked ? 'is-picked' : ''}>
          <dt>{item.name}</dt>
          <dd>{item.check}</dd>
        </div>
      ))}
    </dl>
  )
}
