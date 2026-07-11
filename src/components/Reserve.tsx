import { useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'

export default function Reserve() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    origin: 'uk',
    draw: 'palaces',
    notes: '',
  })

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="di-section di-section--dark relative overflow-hidden" id="enquire">
      {/* Subtle gold ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(197,164,126,0.06),transparent_70%)] pointer-events-none" />
      <div className="di-container">
        <div className="di-inquiry-layout">
          {/* Left: Copy */}
          <div className="di-inquiry-copy">
            <span className="di-label di-label--gold">Begin Your India Story</span>
            <h2 className="di-inquiry-title">
              Speak with
              <br />
              <em>Laxman</em>
            </h2>
            <p className="di-inquiry-desc">
              Tell us a little about yourselves and the India you imagine.
              This begins a conversation, not a booking — there is nothing to
              decide today, and no template waiting at the other end. Sie
              können uns auch gerne auf Deutsch schreiben.
            </p>

            <div className="di-inquiry-features">
              <div className="di-inquiry-feat">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <div>
                  <strong>Personally answered</strong>
                  <span>You hear from Laxman, not a sales team</span>
                </div>
              </div>
              <div className="di-inquiry-feat">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                <div>
                  <strong>A conversation first</strong>
                  <span>No obligation, no pressure, no packages</span>
                </div>
              </div>
              <div className="di-inquiry-feat">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <div>
                  <strong>Considered, not instant</strong>
                  <span>A thoughtful reply within two days</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="di-inquiry-form-wrap">
            {submitted ? (
              <div className="di-inquiry-success">
                <div className="di-inquiry-success__icon">✓</div>
                <h4 className="di-inquiry-success__title">Thank You</h4>
                <p className="di-inquiry-success__text">
                  Your note has reached us. Laxman will write back personally
                  within two days to begin the conversation — and, in time,
                  your India story.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="di-btn di-btn--outline"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="di-form">
                <div className="di-form__row">
                  <div className="di-form__group">
                    <label htmlFor="name">Your name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Eleanor Whitfield"
                    />
                  </div>
                  <div className="di-form__group">
                    <label htmlFor="email">Email address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. eleanor@example.co.uk"
                    />
                  </div>
                </div>

                <div className="di-form__row">
                  <div className="di-form__group">
                    <label htmlFor="origin">Travelling from</label>
                    <select
                      id="origin"
                      name="origin"
                      value={formData.origin}
                      onChange={handleChange}
                    >
                      <option value="uk">United Kingdom</option>
                      <option value="europe">Europe</option>
                      <option value="usa">United States</option>
                      <option value="canada">Canada</option>
                      <option value="australia">Australia</option>
                      <option value="elsewhere">Elsewhere</option>
                    </select>
                  </div>
                  <div className="di-form__group">
                    <label htmlFor="draw">What draws you to India?</label>
                    <select
                      id="draw"
                      name="draw"
                      value={formData.draw}
                      onChange={handleChange}
                    >
                      <option value="palaces">Palaces & living heritage</option>
                      <option value="villages">Villages & everyday India</option>
                      <option value="traditions">Festivals, music & craft</option>
                      <option value="food">Food & family kitchens</option>
                      <option value="unsure">I don't know yet — that's why I'm writing</option>
                    </select>
                  </div>
                </div>

                <div className="di-form__group di-form__group--full">
                  <label htmlFor="notes">Tell us about the journey you imagine</label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={5}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Roughly when you hope to travel, who is coming, and anything you have always wanted from India..."
                  />
                </div>

                <button type="submit" className="di-btn di-btn--primary di-btn--full">
                  Begin the conversation →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
