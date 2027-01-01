import React, { useEffect, useRef, useState } from 'react'
import { send } from '@emailjs/browser'
import { Link } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ServicePicker from './components/ServicePicker'
import ServiceDetail from './components/ServiceDetail'
import StoryCanvas from './story/StoryCanvas'
import useReveal from './useReveal'
import { SERVICES } from './data/services'
import './App.css'

// The contact form covers every service, plus messages that aren't about one.
const OTHER_TOPICS = ['Job opportunity', 'Something else']
const TOPICS = [...SERVICES.map((s) => s.label), ...OTHER_TOPICS]

function App() {
  const introRef = useRef(null)
  const workRef = useRef(null)
  const contactRef = useRef(null)
  const [serviceId, setServiceId] = useState(SERVICES[0].id)
  const [topic, setTopic] = useState(SERVICES[0].label)
  const service = SERVICES.find((s) => s.id === serviceId)
  const isServiceTopic = !OTHER_TOPICS.includes(topic)
  const [active, setActive] = useState('intro')

  const [emailName, setEmailName] = useState('')
  const [emailAddress, setEmailAddress] = useState('')
  const [emailMessage, setEmailMessage] = useState('')
  const [emailStatus, setEmailStatus] = useState('idle')

  useReveal()

  // Arriving from the résumé page with /#work or /#contact: jump to that section.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return undefined
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 400)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const sections = [
      ['intro', introRef],
      ['work', workRef],
      ['contact', contactRef],
    ]
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = sections.find(([, ref]) => ref.current === entry.target)
            if (match) setActive(match[0])
          }
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )
    sections.forEach(([, ref]) => ref.current && observer.observe(ref.current))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (ref) => ref.current?.scrollIntoView({ behavior: 'smooth' })

  const pickService = (id) => {
    setServiceId(id)
    setTopic(SERVICES.find((s) => s.id === id).label)
    scrollTo(workRef)
  }

  // Keep the page in step when the topic is changed inside the form.
  const pickTopic = (t) => {
    setTopic(t)
    const match = SERVICES.find((s) => s.label === t)
    if (match) setServiceId(match.id)
  }

  const sendEmail = () => {
    // A picked service already says what they want, so the message is optional.
    if (!/\S+@\S+\.\S+/.test(emailAddress) || (!isServiceTopic && emailMessage.trim() === '')) {
      setEmailStatus('error')
      return
    }
    setEmailStatus('sending')
    send(
      'service_jgqvxe4',
      'template_gi813u2',
      { from_name: emailName, to_name: 'Shanka', message: `[${topic}] ${emailMessage}`, reply_to: emailAddress, topic },
      'PMbuGmUBbitnn0i_o'
    )
      .then(() => {
        setEmailAddress('')
        setEmailName('')
        setEmailMessage('')
        setEmailStatus('sent')
      })
      .catch(() => setEmailStatus('error'))
  }

  return (
    <div className="site">
      <div className="loader" aria-hidden="true">
        <svg viewBox="0 0 120 80" className="loader__mark">
          <rect x="22" y="8" width="76" height="50" rx="4" />
          <rect x="30" y="15" width="60" height="36" rx="1" />
          <path d="M8 64 h104 l-8 8 h-88 z" />
        </svg>
      </div>

      <StoryCanvas service={serviceId} />

      <Header active={active} sections={{ intro: introRef, work: workRef, contact: contactRef }} />

      <main>
        {/* 1. Ask: what do they need? */}
        <section ref={introRef} id="intro" className="hero" data-stage="hero">
          <div className="hero__desk" aria-hidden="true" />
          <div className="hero__lockup">
            <p className="tagline rv">Shanka Tech · Little Rock, AR</p>
            <h1 className="hero__title rv">What do you need built?</h1>
            <p className="hero__intro body-copy rv">
              Hi, I'm Shamarl. I build websites and products for brands, fast with AI and finished by hand.
            </p>
          </div>
          <ServicePicker picked={serviceId} onPick={pickService} />
        </section>

        {/* 2. Answer: what that type of work includes */}
        <section ref={workRef} id="work" className="service" data-stage="service">
          <ServiceDetail service={service} onStart={() => scrollTo(contactRef)} onBack={() => scrollTo(introRef)} />
        </section>

        {/* 3. Act: the form, already set to their choice */}
        <section ref={contactRef} id="contact" className="contact-form-section" data-stage="away">
          <div className="contact__lead">
            <h2 className="heading rv">{isServiceTopic ? service.form : "Let's talk."}</h2>
            <p className={`hire-cta label-sm ${topic === 'Job opportunity' ? 'is-on' : ''}`}>
              Hiring for a role? <Link className="text-link" to="/resume">See my résumé →</Link>
            </p>
          </div>
          <div className="contact__form-wrap">
            <form
              className="contact-form rv"
              onSubmit={(e) => {
                e.preventDefault()
                sendEmail()
              }}
            >
              <fieldset className="topic">
                <legend className="label-sm">I need</legend>
                {TOPICS.map((t) => (
                  <label key={t} className={`topic__opt ${topic === t ? 'is-on' : ''}`}>
                    <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => pickTopic(t)} />
                    {t}
                  </label>
                ))}
              </fieldset>
              <label className="field">
                <span className="label-sm">Your name</span>
                <input value={emailName} onChange={(e) => setEmailName(e.target.value)} autoComplete="name" />
              </label>
              <label className="field">
                <span className="label-sm">Your email</span>
                <input
                  type="email"
                  value={emailAddress}
                  onChange={(e) => setEmailAddress(e.target.value)}
                  autoComplete="email"
                />
              </label>
              <label className="field">
                <span className="label-sm">{isServiceTopic ? 'Anything I should know? (optional)' : 'Your message'}</span>
                <textarea rows={4} value={emailMessage} onChange={(e) => setEmailMessage(e.target.value)} />
              </label>
              <div className="form-row">
                <span className="label-sm form-status" role="status">
                  {emailStatus === 'error' && 'Please check your details and try again.'}
                  {emailStatus === 'sent' && 'Message sent — thank you.'}
                  {emailStatus === 'sending' && 'Sending…'}
                </span>
                <button type="submit" className="btn-pill" disabled={emailStatus === 'sending'}>
                  {isServiceTopic ? service.cta : 'Send message'}
                </button>
              </div>
            </form>
            <nav className="socials rv" aria-label="Social links">
              <a className="text-link" href="https://twitter.com/Shanka26/" target="_blank" rel="noopener noreferrer">Twitter</a>
              <a className="text-link" href="https://github.com/Shanka26" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="text-link" href="https://www.linkedin.com/in/shamarl-l-a70864118" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </nav>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  )
}

export default App
