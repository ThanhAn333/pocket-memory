import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { GraduationCap, Leaf, Volume2, VolumeX } from 'lucide-react'
import { Envelope } from './components/Envelope'
import { NameGate } from './components/NameGate'
import { AmbientEffects } from './components/AmbientEffects'
import { Album, Ceremony, Closing, Graduate } from './components/Chapters'
import { invitation } from './config/invitation'
import { useStoryMotion } from './hooks/useMotion'
import './App.css'

function SoundControl() {
  const audio = useRef<HTMLAudioElement>(null)
  const pending = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const element = audio.current
    if (!element) return

    let active = true
    function removeGestureFallback() {
      document.removeEventListener('click', startOnGesture, true)
      document.removeEventListener('submit', startOnGesture, true)
    }
    function startOnGesture(event: Event) {
      if (event.target instanceof Element && event.target.closest('.sound')) return
      removeGestureFallback()
      if (element?.paused) {
        void element.play().catch(() => {
          if (active) setMessage('Hãy chạm nút âm thanh để bật nhạc.')
        })
      }
    }

    document.addEventListener('click', startOnGesture, true)
    document.addEventListener('submit', startOnGesture, true)
    element.addEventListener('playing', removeGestureFallback, { once: true })
    void element.play().catch((error: unknown) => {
      if (!active || !element.paused) return
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        setMessage('Chạm vào trang để bắt đầu nhạc.')
      } else if (!(error instanceof DOMException && error.name === 'AbortError')) {
        removeGestureFallback()
        setMessage('Không thể phát nhạc nền.')
      }
    })

    return () => {
      active = false
      removeGestureFallback()
      element.removeEventListener('playing', removeGestureFallback)
      element.pause()
    }
  }, [])

  async function toggle() {
    const element = audio.current
    if (!element) {
      setMessage((current) => current ? '' : 'Nhạc nền chưa được thêm.')
      return
    }
    if (pending.current) return
    if (!element.paused) {
      element.pause()
      setMessage('')
      return
    }
    pending.current = true
    setMessage('')
    try {
      await element.play()
    } catch {
      setMessage('Không thể phát nhạc nền.')
    } finally {
      pending.current = false
    }
  }

  return <div className="sound">
    {invitation.musicUrl && <audio ref={audio} src={invitation.musicUrl} preload="auto" loop
      onPlaying={() => { setPlaying(true); setMessage('') }} onPause={() => setPlaying(false)} onError={() => {
        setPlaying(false)
        setMessage('Không thể phát nhạc nền.')
      }} />}
    <button className="sound-button" onClick={toggle} aria-pressed={playing} aria-label="Nhạc nền">
      {playing ? <Volume2 size={16} /> : <VolumeX size={16} />}<span>{playing ? 'Tắt nhạc' : 'Bật nhạc'}</span>
    </button>
    <div className="sound-status" role="status">{message}</div>
  </div>
}

type Stage = 'name' | 'envelope' | 'letter'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function App() {
  const story = useRef<HTMLDivElement>(null)
  const focusTarget = useRef('graduate')
  const leaving = useRef(false)
  const [replay, setReplay] = useState(0)
  const [ambientEffects, setAmbientEffects] = useState(true)
  const [guest, setGuest] = useState('')
  const [stage, setStage] = useState<Stage>('name')
  useStoryMotion(story, replay)

  function showStage(next: Stage) {
    leaving.current = false
    setStage(next)
    setReplay((value) => value + 1)
  }

  useEffect(() => {
    if (window.location.hash) window.history.replaceState(null, '', window.location.pathname + window.location.search)
    function onPopState(event: PopStateEvent) {
      leaving.current = false
      focusTarget.current = 'graduate'
      setStage((current) => current === 'name' ? current : event.state?.letter ? 'letter' : 'envelope')
      setReplay((value) => value + 1)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (stage !== 'name') return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [stage])

  useEffect(() => {
    if (stage === 'name') return
    const section = document.getElementById(stage === 'letter' ? focusTarget.current : 'envelope-page')
    section?.querySelector<HTMLElement>('h1, h2')?.focus({ preventScroll: true })
    if (stage === 'letter' && focusTarget.current !== 'graduate') section?.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [stage, replay])

  function enter(name: string) {
    setGuest(name)
    showStage('envelope')
  }

  function openLetter(target: 'graduate' | 'ceremony') {
    if (leaving.current) return
    leaving.current = true
    focusTarget.current = target
    const go = () => {
      window.history.pushState({ letter: true }, '', '#thu-moi')
      showStage('letter')
    }
    const page = document.getElementById('envelope-page')
    if (prefersReducedMotion() || !page) {
      go()
      return
    }
    gsap.to(page, { autoAlpha: 0, y: -18, duration: 0.5, ease: 'power2.in', delay: target === 'graduate' ? 0.55 : 0, onComplete: go })
  }

  function restart() {
    focusTarget.current = 'graduate'
    if (window.history.state?.letter) window.history.back()
    else showStage('envelope')
  }

  function changeName() {
    if (window.history.state?.letter) window.history.replaceState(null, '', window.location.pathname + window.location.search)
    showStage('name')
  }

  return (<>
    {stage === 'name' && <NameGate onEnter={enter} ambientEffects={ambientEffects} />}
    <div ref={story} id="top" data-ambient={ambientEffects ? 'on' : 'off'} inert={stage === 'name'}>
      <AmbientEffects enabled={ambientEffects && stage !== 'name'} />
      {stage === 'letter' && <a className="skip-link" href="#ceremony">Đến thông tin buổi lễ</a>}
      <header className="site-header">
        <a className="wordmark" href="#top" lang="en"><GraduationCap size={25} strokeWidth={1.25} /> The Next Chapter</a>
        <div className="header-controls">
          <button type="button" className="sound-button ambient-toggle" aria-label="Hiệu ứng nền"
            title="Bật hoặc tắt hoa lá và bong bóng" aria-pressed={ambientEffects} onClick={() => setAmbientEffects((enabled) => !enabled)}>
            <Leaf size={17} />
          </button>
          <SoundControl />
        </div>
      </header>
      {stage === 'letter'
        ? <main key={`letter-${replay}`} className="letter-page">
            <Graduate />
            <Album />
            <Ceremony guest={guest} />
            <Closing guest={guest} onReplay={restart} onChangeName={changeName} />
          </main>
        : <main key={`envelope-${replay}`}>
            <section className="hero" id="envelope-page" aria-labelledby="hero-title">
              <div className="hero-copy">
                <p className="chapter-label" data-intro lang="en"><span aria-hidden="true" />01 / A Letter for You<span aria-hidden="true" /></p>
                <h1 id="hero-title" tabIndex={-1} data-intro lang="en">A little letter <em>for you.</em></h1>
                <p data-intro>Có một lời mời đặc biệt dành cho <strong className="guest-name">{guest || 'bạn'}</strong>.</p>
              </div>
              <Envelope guest={guest} onOpen={() => openLetter('graduate')} onSkip={() => openLetter('ceremony')} />
            </section>
          </main>}
      {stage === 'letter' && <footer className="site-footer"><a className="wordmark" href="#top" lang="en"><GraduationCap size={21} strokeWidth={1.25} /> The Next Chapter</a></footer>}
    </div>
  </>)
}

export default App
