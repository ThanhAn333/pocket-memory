import { useState, type FormEvent } from 'react'
import { Check, Send } from 'lucide-react'
import { invitation as event } from '../config/invitation'
import { cleanName, MAX_NAME_LENGTH } from './NameGate'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const MAX_MESSAGE_LENGTH = 500

export function RsvpForm({ guest }: { guest: string }) {
  const [name, setName] = useState(guest)
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [sentAs, setSentAs] = useState('')
  const configured = Boolean(event.rsvpEndpoint)
  const ready = configured && cleanName(name).length > 0 && status !== 'sending'

  async function submit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault()
    if (!ready) return
    const payload = {
      name: cleanName(name),
      message: message.trim().slice(0, MAX_MESSAGE_LENGTH),
      website,
    }
    setStatus('sending')
    try {
      const response = await fetch(event.rsvpEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      })
      const result: unknown = await response.json()
      if (!response.ok || !(result && typeof result === 'object' && 'ok' in result && result.ok === true)) throw new Error('rejected')
      setSentAs(payload.name)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent' && sentAs) {
    return (
      <div className="rsvp-card rsvp-done" role="status">
        <span className="rsvp-check" aria-hidden="true"><Check size={22} /></span>
        <p className="rsvp-done-title">Cảm ơn {sentAs}!</p>
        <p>Mình đã nhận được xác nhận của bạn. Hẹn gặp bạn ở buổi lễ nhé!</p>
        <button type="button" className="text-link" onClick={() => setStatus('idle')}>Gửi lại phản hồi khác</button>
      </div>
    )
  }

  return (
    <form className="rsvp-card" onSubmit={submit} noValidate aria-labelledby="rsvp-title">
      <p id="rsvp-title" className="rsvp-title">Xác nhận tham dự</p>

      <label className="rsvp-field">
        <span>Tên của bạn</span>
        <input type="text" autoComplete="name" maxLength={MAX_NAME_LENGTH} value={name} onChange={(e) => setName(e.target.value)} required />
      </label>

      <label className="rsvp-field">
        <span>Lời nhắn <small>(không bắt buộc)</small></span>
        <textarea rows={4} placeholder="Gửi vài lời chúc mừng nhé…" maxLength={MAX_MESSAGE_LENGTH} value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>

      <label className="rsvp-trap" aria-hidden="true">
        Website<input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </label>

      <button className="button primary rsvp-submit" type="submit" disabled={!ready}>
        <Send size={16} /> {status === 'sending' ? 'Đang gửi…' : 'Gửi xác nhận'}
      </button>
      <p className="rsvp-note" role="status">
        {!configured
          ? 'Biểu mẫu xác nhận sẽ được cập nhật.'
          : status === 'error'
            ? 'Chưa gửi được, bạn thử lại sau ít phút nhé.'
            : '\u00a0'}
      </p>
    </form>
  )
}
