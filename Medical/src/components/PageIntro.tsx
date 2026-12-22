import type { ReactNode } from 'react'
import type { PhotoInfo } from '../data/photos'
import Photo from './Photo'

type PageIntroProps = { title: ReactNode; lead: string; photo: PhotoInfo; children?: ReactNode }

export default function PageIntro({ title, lead, photo, children }: PageIntroProps) {
  return (
    <section className="page-intro">
      <div className="page-intro-copy">
        <div>
          {children}
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
      </div>
      <div className="page-intro-photo"><Photo photo={photo} priority sizes="(max-width: 860px) 100vw, 52vw" /></div>
    </section>
  )
}
