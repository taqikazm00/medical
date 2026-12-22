import { faqs } from '../data/faqs'

export default function Faq() {
  return (
    <div className="faq">
      {faqs.map((item) => (
        <details key={item.question} name="faq">
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  )
}
