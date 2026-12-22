import { useRef, useState, type FormEvent } from 'react'
import { Flower2, MailOpen } from 'lucide-react'
import gsap from 'gsap'
import { AmbientEffects } from './AmbientEffects'

export const MAX_NAME_LENGTH = 60

export function cleanName(value: string) {
  return Array.from(value.trim().replace(/\s+/g, ' ')).slice(0, MAX_NAME_LENGTH).join('')
}

export function NameGate({ onEnter, ambientEffects }: { onEnter: (name: string) => void; ambientEffects: boolean }) {
  const gate = useRef<HTMLDivElement>(null)
  const leaving = useRef(false)
  const [name, setName] = useState('')
  const ready = cleanName(name).length > 0

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (leaving.current) return
    const value = cleanName(name)
    if (!value) return
    leaving.current = true
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !gate.current) {
      onEnter(value)
      return
    }
    gsap.timeline({ onComplete: () => onEnter(value) })
      .to(gate.current.querySelector('.gate-card'), { y: -18, opacity: 0, duration: 0.4, ease: 'power2.in' })
      .to(gate.current, { autoAlpha: 0, duration: 0.45, ease: 'power1.out' }, 0.2)
  }

  return (
    <div ref={gate} className="name-gate" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <AmbientEffects enabled={ambientEffects} />
      <form className="gate-card" onSubmit={submit} noValidate>
        <span className="gate-seal" aria-hidden="true"><Flower2 size={26} strokeWidth={1.1} /></span>
        <p className="chapter-label" lang="en"><span aria-hidden="true" />The Next Chapter<span aria-hidden="true" /></p>
        <h1 id="gate-title" lang="en">Who is this <em>letter for?</em></h1>
        <p className="gate-intro">Có một lá thư đang chờ được mở. Hãy cho mình biết tên của bạn nhé.</p>
        <label className="gate-label" htmlFor="guest-name">Tên của bạn</label>
        <input id="guest-name" className="gate-input" type="text" autoComplete="name" autoFocus
          maxLength={MAX_NAME_LENGTH} placeholder="Nhập tên của bạn" value={name}
          aria-describedby="gate-hint" onChange={(event) => setName(event.target.value)} />
        <p id="gate-hint" className="gate-hint">{ready ? '\u00a0' : 'Nhập tên để mở thư mời.'}</p>
        <button className="button primary gate-submit" type="submit" disabled={!ready}><MailOpen size={17} /> Mở thư mời</button>
      </form>
    </div>
  )
}
