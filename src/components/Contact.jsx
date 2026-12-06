import { useState } from 'react'
import Icon from './Icon.jsx'
import { socials } from '../data/socials.js'

// The Formspree form id comes from the VITE_FORMSPREE_ID environment variable (see README).
const FORM_ID = import.meta.env.VITE_FORMSPREE_ID

const MESSAGES = {
  sent: 'Thanks! Your message was sent. I’ll reply soon.',
  error: 'Something went wrong and your message was not sent. Please try again, or message me on LinkedIn.',
  unconfigured: 'The message form isn’t set up yet. Please reach out on LinkedIn or GitHub for now.',
}

export default function Contact() {
  const [status, setStatus] = useState('idle')

  

const onSubmit = async (e) => {
  e.preventDefault()

  const form = e.currentTarget

  console.log("Form ID:", FORM_ID)

  if (!FORM_ID?.trim()) {
    console.error("Missing Formspree ID")
    setStatus("unconfigured")
    return
  }

  setStatus("sending")

  try {
    const formData = new FormData(form)

    const response = await fetch(
      `https://formspree.io/f/${FORM_ID.trim()}`,
      {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      }
    )

    const responseText = await response.text()

    console.log("HTTP Status:", response.status)
    console.log("Server Response:", responseText)

    let result

    try {
      result = JSON.parse(responseText)
    } catch {
      throw new Error("Server returned an invalid response")
    }

    if (!response.ok) {
      throw new Error(
        result.errors?.map(e => e.message).join(", ") ||
        `HTTP Error ${response.status}`
      )
    }

    console.log("Message submitted successfully")

    form.reset()
    setStatus("sent")

  } catch (error) {
    console.error("CONTACT FORM ERROR:", error)
    setStatus("error")
  }
}



  return (
    <section id="contact">
      <div className="wrap">
        <p className="sec">contact</p>
        <div className="contact">
          <div>
            <h2>Let’s build something intelligent together.</h2>
            <p>Have a GenAI, ML or backend project in mind, or a role to discuss? Send me a message here, or find me on LinkedIn or GitHub.</p>
            <div className="chips">
              {socials.map((s) => (
                <a key={s.name} className="chip" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} profile`}>
                  <Icon name={s.name} />{s.label}
                </a>
              ))}
            </div>
          </div>
          <form onSubmit={onSubmit}>
            <input name="name" placeholder="Your name" aria-label="Your name" required />
            <input name="email" type="email" placeholder="Your email" aria-label="Your email" required />
            <textarea name="message" placeholder="Write your message" aria-label="Message" required />
            <input name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
            <button className="btn p" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p className={`form-status ${status === 'sent' ? 'ok' : status === 'error' || status === 'unconfigured' ? 'err' : ''}`} role="status" aria-live="polite">
              {MESSAGES[status] || ''}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
