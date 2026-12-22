import { useEffect, useRef, useState, type FormEvent } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { denials } from '../data/denials'
import { faqs } from '../data/faqs'
import { servedStates } from '../data/locations'
import { services } from '../data/services'
import { site } from '../data/site'
import { specialties } from '../data/specialties'

type Action = { label: string; ask?: string; to?: string }
type Reply = { text: string; actions?: Action[] }
type Message = Reply & { from: 'visitor' | 'assistant' }

const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`)
const otherStates = /\b(alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|florida|georgia|hawaii|idaho|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|missouri|montana|nebraska|nevada|new (hampshire|jersey|mexico|york)|(north|south) (carolina|dakota)|ohio|oklahoma|oregon|pennsylvania|rhode island|tennessee|texas|utah|vermont|virginia|washington|wisconsin|wyoming)\b/
const contact: Action = { label: 'Leave a message', to: '/contact' }
const start: Action[] = [
  { label: 'What do you do?', ask: 'What services do you offer?' },
  { label: 'What does it cost?', ask: 'How much does it cost?' },
  { label: 'A claim was denied', ask: 'A claim was denied' },
  { label: 'Where do you work?', ask: 'Which states do you serve?' },
  { label: 'Talk to a person', ask: 'I want to talk to a person' },
]
const hello: Message = {
  from: 'assistant',
  text: `Hi, I’m ${site.shortName}’s automated assistant. I can answer common questions or point you to a person. Please don’t share patient details here.`,
  actions: start,
}

/** Answers come from the site's own content. Nothing typed here is sent anywhere. */
function answer(input: string): Reply {
  const text = input.toLowerCase()
  const has = (...words: string[]) => words.some((word) => new RegExp(`\\b${word}`).test(text))

  if (has('dob', 'mrn', 'ssn', 'date of birth', 'patient name') || /\d{7,}/.test(text.replace(/[\s()-]/g, ''))) {
    return { text: 'Please don’t type patient or personal ID details here. Tell me the general problem instead, without names or numbers.', actions: start }
  }
  const code = denials.find((item) => new RegExp(`\\b(co\\W?)?${item.code.slice(3)}\\b`).test(text))
  if (code) return { text: `${code.code}: ${code.plain} ${code.detail} Next step: ${code.next}`, actions: [{ label: 'Denial management', to: '/services/denial-management' }, contact] }
  if (has('person', 'human', 'call', 'phone', 'email', 'contact', 'talk', 'speak', 'agent', 'meeting')) {
    return { text: `You can reach our team at ${site.email}${site.phone ? ` or ${site.phone}` : ''}, or leave a message on the contact page.`, actions: [contact] }
  }
  if (has('cost', 'price', 'pricing', 'fee', 'quote', 'rate', 'charge', 'how much', 'percent')) return { text: faqs[2].answer, actions: [{ label: 'Ask for a quote', to: '/contact' }] }
  const specialty = specialties.find((item) => text.includes(item.name.toLowerCase().split(' ')[0].slice(0, 7)))
  if (specialty) return { text: `Yes, we support ${specialty.name.toLowerCase()}. What we check first: ${specialty.check.charAt(0).toLowerCase()}${specialty.check.slice(1)}`, actions: [{ label: 'All specialties', to: '/specialties' }, contact] }
  if (has('specialt')) return { text: `We support ${list(specialties.map((item) => item.name.toLowerCase()))}. If yours isn’t listed, ask us.`, actions: [{ label: 'See specialties', to: '/specialties' }, contact] }
  const state = servedStates.find((item) => text.includes(item.name.toLowerCase()))
  if (state) return { text: `Yes, we serve ${state.name}${state.headOffice ? ', and our head office is there' : ''}.`, actions: [{ label: 'See the map', to: `/locations?state=${state.code}` }, contact] }
  if (otherStates.test(text)) return { text: `Right now we work in ${list(servedStates.map((item) => item.name))}. Leave a message and we’ll tell you if we can help in your state too.`, actions: [contact] }
  if (has('state', 'where', 'location', 'office', 'area')) return { text: `Our head office is in ${site.location}. We work in ${list(servedStates.map((item) => item.name))}. Somewhere else in the U.S.? Ask us.`, actions: [{ label: 'See the map', to: '/locations' }, contact] }
  if (has('denied', 'denial', 'reject', 'appeal')) return { text: 'Sorry, that’s frustrating. Which code is on the remittance? I can explain these three.', actions: [...denials.map((item) => ({ label: item.code, ask: item.code })), { label: 'It’s another code', to: '/contact' }] }
  if (has('ehr', 'emr', 'software', 'epic', 'system')) return { text: faqs[1].answer, actions: [contact] }
  if (has('hipaa', 'privacy', 'secure', 'security', 'safe')) return { text: faqs[4].answer, actions: [{ label: 'Privacy policy', to: '/privacy' }] }
  if (has('start', 'begin', 'onboard', 'sign up', 'switch')) return { text: faqs[3].answer, actions: [contact] }
  const service = services.find((item) => text.includes(item.title.toLowerCase().split(/[ -]/)[item.slug === 'medical-coding' ? 1 : 0].slice(0, 7)))
  if (service) return { text: service.text, actions: [{ label: service.title, to: `/services/${service.slug}` }, contact] }
  if (has('service', 'offer', 'do you do', 'help with', 'billing', 'claim')) return { text: `We help with ${list(services.map((item) => item.title.toLowerCase()))}. You can take one or several.`, actions: [{ label: 'See services', to: '/services' }, contact] }
  if (has('hi', 'hello', 'hey', 'thank')) return { text: 'Hello! What can I help you with?', actions: start }
  return { text: 'I don’t have an answer for that, but our team can help. Leave a message, or pick one of these.', actions: [contact, ...start.slice(0, 4)] }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([hello])
  const [draft, setDraft] = useState('')
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open) input.current?.focus({ preventScroll: true })
  }, [open])
  useEffect(() => {
    const last = log.current?.lastElementChild?.previousElementSibling as HTMLElement | null
    if (messages.length > 1 && last) log.current!.scrollTo({ top: last.offsetTop - 12, behavior: 'smooth' })
  }, [messages])

  function ask(text: string) {
    if (!text.trim()) return
    setMessages((current) => [...current, { from: 'visitor', text: text.trim() }, { from: 'assistant', ...answer(text) }])
    setDraft('')
  }
  function submit(event: FormEvent) {
    event.preventDefault()
    ask(draft)
  }
  function close() {
    setOpen(false)
    launcher.current?.focus()
  }

  return (
    <div className="chat" onKeyDown={(event) => { if (event.key === 'Escape' && open) close() }}>
      {open && (
        <section className="chat-panel" role="dialog" aria-label={`Chat with ${site.name}`}>
          <header>
            <div><strong>Ask {site.shortName}</strong><span>Automated assistant</span></div>
            <button type="button" aria-label="Close chat" onClick={close}><X /></button>
          </header>
          <div className="chat-log" ref={log} role="log" aria-live="polite" tabIndex={0}>
            {messages.map((message, index) => (
              <div key={index} className={`chat-message from-${message.from}`}>
                <p>{message.text}</p>
                {message.actions && index === messages.length - 1 && (
                  <div className="chat-actions">
                    {message.actions.map((action) => action.to
                      ? <Link key={action.label} to={action.to} viewTransition onClick={() => setOpen(false)}>{action.label}</Link>
                      : <button key={action.label} type="button" onClick={() => ask(action.ask!)}>{action.label}</button>)}
                  </div>
                )}
              </div>
            ))}
          </div>
          <form onSubmit={submit}>
            <input ref={input} value={draft} onChange={(event) => setDraft(event.target.value)} aria-label="Your question" placeholder="Type a question" maxLength={300} autoComplete="off" />
            <button type="submit" aria-label="Send"><Send size={20} /></button>
          </form>
        </section>
      )}
      <button ref={launcher} className="chat-launcher" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <MessageCircle size={22} />}<span>{open ? 'Close' : 'Chat'}</span>
      </button>
    </div>
  )
}
