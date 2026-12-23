import { useEffect, useState } from 'react'
import { ArrowUpRight, CalendarCheck, CalendarDays, Flower2, GraduationCap, MapPin, Phone, RotateCcw, Share2 } from 'lucide-react'
import { invitation as event } from '../config/invitation'
import { downloadCalendar, eventFormatter, makeCalendar, parseEventDate } from '../lib/calendar'
import { invitationLink, shareInvitation } from '../lib/share'
import { RsvpForm } from './RsvpForm'

const graduate = event.graduateName || 'Tên người tốt nghiệp'
const university = event.university || 'Tên trường đại học'
const starts = parseEventDate(event.dateTimeISO)
const ends = parseEventDate(event.endDateTimeISO)
const location = [event.venue, event.address].filter(Boolean).join(', ')

function ChapterLabel({ children }: { children: string }) {
  return <p className="chapter-label" lang="en"><span aria-hidden="true" />{children}<span aria-hidden="true" /></p>
}

function ChapterEffects() {
  return <>
    <div className="chapter-transition" aria-hidden="true"><span /></div>
    <div className="chapter-bubbles" aria-hidden="true">
      <span /><span /><span /><span /><span /><span />
    </div>
  </>
}

function initials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  return words.slice(-2).map((word) => Array.from(word)[0]).join('').toLocaleUpperCase('vi-VN')
}

export function Graduate() {
  const monogram = initials(event.graduateName)
  return (
    <section className="chapter graduate" id="graduate" aria-labelledby="graduate-title">
      <ChapterEffects />
      <div className="chapter-inner">
        <div className="chapter-heading">
          <ChapterLabel>02 / The Unfolding</ChapterLabel>
          <h2 id="graduate-title" tabIndex={-1} lang="en">A new chapter <em>begins.</em></h2>
        </div>
        <article className="name-card" data-reveal>
          <div className="monogram" aria-hidden="true">
            {event.avatarUrl
              ? <img src={event.avatarUrl} alt="" width={74} height={74} />
              : monogram ? <span>{monogram}</span> : <GraduationCap size={30} strokeWidth={1.1} />}
          </div>
          <p className="name-card-kicker" lang="en">The Graduate</p>
          <p className="name-card-name">{graduate}</p>
          <div className="name-card-rule" aria-hidden="true"><Flower2 size={16} strokeWidth={1.2} /></div>
          <p className="name-card-degree">{event.degree || 'Ngành học sẽ được cập nhật'}</p>
          <p>{university}</p>
          {event.classYears && <p className="class-year">{event.classYears}</p>}
        </article>
      </div>
    </section>
  )
}

export function Album() {
  return (
    <section className="chapter album" id="memories" aria-labelledby="album-title">
      <ChapterEffects />
      <div className="chapter-inner">
        <div className="chapter-heading">
          <ChapterLabel>03 / The Memory Notes</ChapterLabel>
          <h2 id="album-title" lang="en">Little moments,<br /><em>big memories.</em></h2>
          <p>Có những hành trình không được đo bằng thời gian, mà bằng những kỷ niệm ta mang theo.</p>
        </div>
        <ol className="memory-notes">
          {event.memories.map((memory, index) => (
            <li className="memory-note" key={index} data-reveal>
              <span className="memory-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <p className="memory-title" lang="en">{memory.title}</p>
              <p className="memory-text">{memory.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Countdown({ date }: { date: Date | null }) {
  const [now, setNow] = useState(Date.now)
  const target = date?.getTime()
  const expired = target !== undefined && now >= target

  useEffect(() => {
    if (target === undefined || expired) return
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [target, expired])

  if (target === undefined) return null
  if (expired) return <p className="countdown-note">Thời điểm bắt đầu buổi lễ đã qua.</p>

  const remaining = Math.ceil((target - now) / 1000)
  const parts = [
    [Math.floor(remaining / 86400), 'Ngày'],
    [Math.floor(remaining / 3600) % 24, 'Giờ'],
    [Math.floor(remaining / 60) % 60, 'Phút'],
    [remaining % 60, 'Giây'],
  ] as const

  return <dl className="countdown" aria-label="Đếm ngược đến lễ tốt nghiệp">
    {parts.map(([value, unit]) => <div key={unit}><dt>{unit}</dt><dd>{String(value).padStart(2, '0')}</dd></div>)}
  </dl>
}

export function Ceremony({ guest }: { guest: string }) {
  const dateLabel = starts && eventFormatter({ dateStyle: 'full' }, event.timeZone).format(starts)
  const timeLabel = starts && eventFormatter({ hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }, event.timeZone).format(starts)
  const calendarReady = starts && ends && ends > starts

  return (
    <section className="chapter ceremony" id="ceremony" aria-labelledby="ceremony-title">
      <ChapterEffects />
      <div className="invitation-card">
        <Flower2 className="card-flower" size={35} strokeWidth={1} />
        <ChapterLabel>04 / The Special Day</ChapterLabel>
        <h2 id="ceremony-title" tabIndex={-1} lang="en">Save the <em>Date</em></h2>
        <p className="ceremony-subtitle" lang="en">Graduation Ceremony</p>
        {guest && <p className="ceremony-guest">Trân trọng kính mời<strong className="guest-name">{guest}</strong>đến chung vui trong lễ tốt nghiệp của</p>}
        <div className="graduate-details">
          <p className="graduate-name">{graduate}</p>
          <p>{university}</p>
          <p>{event.degree || 'Ngành học sẽ được cập nhật'}</p>
        </div>
        <p className="event-date">{starts ? <time dateTime={event.dateTimeISO}>{dateLabel}</time> : 'Ngày tổ chức sẽ được cập nhật'}</p>
        <dl className="event-details">
          <div><CalendarDays size={20} /><dt>Giờ bắt đầu</dt><dd>{timeLabel || 'Đang cập nhật'}</dd></div>
          <div><MapPin size={20} /><dt>Địa điểm</dt><dd>{event.venue || 'Đang cập nhật'}<br />{event.address || 'Địa chỉ sẽ được cập nhật'}</dd></div>
          {event.contactPhone && <div><Phone size={20} /><dt>Liên hệ</dt><dd><a className="contact-phone" href={`tel:${event.contactPhone.replace(/[^\d+]/g, '')}`}>{event.contactPhone}</a></dd></div>}
        </dl>
        <Countdown date={starts} />
        <div className="button-row">
          {event.mapUrl
            ? <a className="button secondary" href={event.mapUrl} target="_blank" rel="noopener noreferrer"><MapPin size={17} /> Google Maps <ArrowUpRight size={14} /></a>
            : <button className="button secondary" disabled><MapPin size={17} /> Bản đồ chưa có</button>}
          <button className="button secondary" disabled={!calendarReady} onClick={() => {
            if (calendarReady) downloadCalendar(makeCalendar(starts, ends, event.graduateName, location))
          }}><CalendarDays size={17} /> {calendarReady ? 'Thêm vào lịch' : 'Lịch chưa có'}</button>
        </div>
      </div>
    </section>
  )
}

export function Closing({ guest, onReplay, onChangeName }: { guest: string; onReplay: () => void; onChangeName: () => void }) {
  const [feedback, setFeedback] = useState('')
  const [manualUrl, setManualUrl] = useState('')
  const [rsvpOpen, setRsvpOpen] = useState(false)

  async function share() {
    let url: string
    try {
      url = invitationLink(event.siteUrl)
    } catch {
      url = invitationLink('')
    }
    const result = await shareInvitation(url)
    setFeedback(result)
    setManualUrl(result.startsWith('Bạn có thể') ? url : '')
  }

  return (
    <section className="chapter closing" id="rsvp" aria-labelledby="closing-title">
      <ChapterEffects />
      <div className="chapter-inner">
        <Flower2 className="closing-flower" size={48} strokeWidth={0.85} />
        <ChapterLabel>05 / With Love</ChapterLabel>
        <h2 id="closing-title" lang="en">See you <em>there.</em></h2>
        <div className="closing-letter">{guest && <p className="closing-salutation">Thân gửi {guest},</p>}{event.invitationMessage.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
        <div className="button-row">
          <button className="button primary" type="button" aria-expanded={rsvpOpen} aria-controls="rsvp-form"
            onClick={() => setRsvpOpen((open) => !open)}><CalendarCheck size={17} /> Mình sẽ đến</button>
          <button className="button secondary" onClick={share}><Share2 size={17} /> Chia sẻ thư mời</button>
        </div>
        <div id="rsvp-form" hidden={!rsvpOpen}>{rsvpOpen && <RsvpForm guest={guest} />}</div>
        <div role="status" className="share-status">{feedback}</div>
        {manualUrl && <input className="share-url" aria-label="Đường dẫn thư mời" value={manualUrl} readOnly onFocus={(e) => e.currentTarget.select()} />}
        <button className="text-link replay" onClick={() => { setFeedback(''); setManualUrl(''); onReplay() }}><RotateCcw size={15} /> Xem lại từ đầu</button>
        <button className="text-link change-name" onClick={() => { setFeedback(''); setManualUrl(''); onChangeName() }}>Không phải {guest || 'bạn'}? Đổi tên</button>
      </div>
    </section>
  )
}
