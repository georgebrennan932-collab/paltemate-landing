import { useEffect, useRef, useState } from 'react'
import './App.css'

const features = [
  {
    title: 'AI Coach',
    info: 'Get adaptive coaching suggestions based on your patterns, goals, and daily habits.',
  },
  {
    title: 'Allergy warnings',
    info: 'PlateMate flags potential allergens early, helping you avoid risky foods before logging.',
  },
  {
    title: 'Medication-aware support',
    info: 'Nutrition guidance adjusts with medication timing and health context for safer planning.',
  },
  {
    title: 'Voice food logging',
    info: 'Speak your meals naturally and convert them into structured nutrition entries in seconds.',
  },
  {
    title: 'Barcode scanning',
    info: 'Scan packaged foods quickly to capture nutrition data and ingredient context instantly.',
  },
  {
    title: 'Meal planner',
    info: 'Create realistic weekly plans tailored to your routine, preferences, and nutrition targets.',
  },
  {
    title: 'Progress tracking',
    info: 'Track momentum with clear insights across nutrition, consistency, and habit improvements.',
  },
  {
    title: 'Water tracking',
    info: 'Monitor hydration with clear daily goals and reminders designed to be helpful, not noisy.',
  },
  {
    title: 'Step tracking',
    info: 'Combine movement and nutrition data to see a more complete picture of your health journey.',
  },
]

const comparisons = [
  {
    title: 'Allergy awareness',
    plateMate: 'Built-in ingredient risk checks and proactive warnings',
    traditional: 'Often relies on manual ingredient checking',
    icon: 'shield',
  },
  {
    title: 'Medical awareness',
    plateMate: 'Considers medication and health context',
    traditional: 'Primarily focused on calorie tracking',
    icon: 'pulse',
  },
  {
    title: 'AI coaching',
    plateMate: 'Adaptive coaching tuned to routines and habits',
    traditional: 'Usually focused on logging and targets',
    icon: 'spark',
  },
  {
    title: 'User experience',
    plateMate: 'Designed to feel supportive and modern',
    traditional: 'More data-heavy experience',
    icon: 'layout',
  },
  {
    title: 'Beginner friendliness',
    plateMate: 'Built for everyday users and realistic routines',
    traditional: 'Can feel overwhelming at first',
    icon: 'user',
  },
]

function ComparisonIcon({ type }) {
  const common = {
    className: 'comparison-icon',
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': 'true',
  }

  switch (type) {
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3.5 19 6.5v5.1c0 4.3-2.7 7.9-7 9.4-4.3-1.5-7-5.1-7-9.4V6.5l7-3Z" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M9.5 12.1 11.2 13.8 14.9 10.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'pulse':
      return (
        <svg {...common}>
          <path d="M4 12h4l2.2-5 3.6 10 1.9-5H20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    case 'spark':
      return (
        <svg {...common}>
          <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
        </svg>
      )
    case 'layout':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M4 9.5h16M9.5 4v16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <path d="M12 4.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm-7 15a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
  }
}

const coachInsights = [
  {
    text: 'Allergy-safe day plan active',
    note: 'Ingredient checks are clear for your planned meals.',
  },
  {
    text: 'Medication timing reminder set',
    note: 'Your next meal suggestion avoids the medication window.',
  },
  {
    text: 'Hydration and step goals on track',
    note: 'The system is keeping your routine balanced and steady.',
  },
  {
    text: 'Protein intake lower than usual today',
    note: 'A simple high-protein option is ready if you want it.',
  },
  {
    text: 'Late shift detected - meal timing adjusted',
    note: 'Coach suggestions have been shifted later to match your day.',
  },
  {
    text: 'High sodium meal logged - hydration reminder added',
    note: 'The next prompt is tuned to help balance the rest of the day.',
  },
  {
    text: 'Daily calorie target adjusted for activity',
    note: 'Your plan is adapting to the extra movement you recorded.',
  },
  {
    text: 'Recovery-focused nutrition suggestions ready',
    note: 'The next recommendations prioritize easier, restorative meals.',
  },
]

const gallery = [
  {
    title: 'Home screen',
    file: 'home-screen.png',
    alt: 'PlateMate home screen showing the main dashboard',
  },
  {
    title: 'AI coach',
    file: 'ai-coach.png',
    alt: 'AI coach screen with coaching guidance and insights',
  },
  {
    title: 'Allergy warning',
    file: 'allergy-warning.png',
    alt: 'Allergy warning screen highlighting a food safety alert',
  },
  {
    title: 'Meal logging',
    file: 'meal-logging.png',
    alt: 'Meal logging screen for capturing nutrition details',
  },
]

const testimonials = [
  {
    role: 'NHS Nurse',
    shift: 'Night shifts',
    image: '/workers/nurse.png',
    alt: 'NHS nurse testimonial photo',
    quote:
      'On back-to-back night shifts I used to skip meals or grab whatever was nearest. PlateMate helps me plan quick options that actually fit my rota and energy dips.',
    tone: 'left',
  },
  {
    role: 'Firefighter',
    shift: '24-hour watch',
    image: '/workers/firefighter.png',
    alt: 'Firefighter testimonial photo',
    quote:
      'Call-outs can wreck your routine. PlateMate keeps my meals simple, tracks hydration, and gives me fast reminders that are realistic when the day changes suddenly.',
    tone: 'right',
  },
  {
    role: 'Paramedic',
    shift: 'Rotating shifts',
    image: '/workers/paramedic.png',
    alt: 'Paramedic testimonial photo',
    quote:
      'I wanted coaching that understood unpredictable breaks. The insight prompts feel practical, not preachy, and I can make better choices even on the busiest days.',
    tone: 'left',
  },
]

function PlateMateLandingPage() {
  const [activeFeature, setActiveFeature] = useState(null)
  const [activeInsight, setActiveInsight] = useState(0)
  const [isCoachPulsing, setIsCoachPulsing] = useState(false)
  const [isCoachScanning, setIsCoachScanning] = useState(false)
  const scanTimerRef = useRef(null)

  const handleScanMyDay = () => {
    if (isCoachScanning) {
      return
    }

    const nextInsightIndex = (activeInsight + 1) % coachInsights.length

    setIsCoachScanning(true)

    if (scanTimerRef.current) {
      window.clearTimeout(scanTimerRef.current)
    }

    scanTimerRef.current = window.setTimeout(() => {
      setActiveInsight(nextInsightIndex)
      setIsCoachScanning(false)
      scanTimerRef.current = null
    }, 1500)
  }

  useEffect(() => {
    return () => {
      if (scanTimerRef.current) {
        window.clearTimeout(scanTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setIsCoachPulsing(false)
    }, 720)

    setIsCoachPulsing(true)

    return () => window.clearTimeout(timeoutId)
  }, [activeInsight])

  return (
    <main className="relative overflow-hidden bg-black text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-drift absolute left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="animate-drift absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl [animation-delay:0.5s]" />
        <div className="animate-drift absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-teal-300/12 blur-3xl [animation-delay:1.1s]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <section className="grid items-center gap-10 pb-20 pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24">
          <div className="animate-fade-up [animation-delay:0.05s]">
            <p className="mb-5 inline-flex rounded-full border border-cyan-200/20 bg-cyan-200/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-100">
              PlateMate Evolve
            </p>
            <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
              Nutrition tracking built for real life.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              AI-powered nutrition coaching with allergy-aware and medically-aware support.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="https://play.google.com/store/apps/details?id=com.georgebrennan.platemate3"
                target="_blank"
                rel="noreferrer"
                className="animate-glow rounded-full bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 px-7 py-4 font-bold text-slate-950 shadow-[0_0_40px_rgba(45,212,191,0.4)] transition hover:-translate-y-0.5"
              >
                Download on Google Play
              </a>
            </div>
          </div>

          <div
            className={`coach-panel animate-fade-up rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-2xl transition duration-500 [animation-delay:0.18s] ${
              isCoachPulsing ? 'coach-panel-pulse' : ''
            }`}
          >
            <div className={`coach-panel-shell rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-5 ${isCoachScanning ? 'coach-panel-scanning' : ''}`}>
              <div className="coach-panel-top flex items-center justify-between gap-4">
                <div className="coach-panel-live inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-cyan-100">
                  <span className="coach-live-dot h-2 w-2 rounded-full bg-cyan-300" />
                  LIVE
                </div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">AI coaching preview</p>
              </div>

              <div className="coach-panel-body relative z-10 mt-5 min-h-[10.5rem]">
                <div aria-hidden="true" className={`coach-scan-overlay ${isCoachScanning ? 'is-active' : ''}`}>
                  <span className="coach-scan-line" />
                  <span className="coach-scan-halo" />
                </div>
                <div key={coachInsights[activeInsight].text} className="coach-panel-body-content animate-fade-up">
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Today’s insight</p>
                  <p className="mt-2 text-2xl font-bold tracking-[-0.03em] text-white sm:text-[1.65rem]">
                    {coachInsights[activeInsight].text}
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-6 text-slate-300 sm:text-[0.98rem]">
                    {coachInsights[activeInsight].note}
                  </p>
                </div>
              </div>

              <div className="coach-panel-footer relative z-10 mt-5 flex items-center justify-between gap-4">
                <button
                  type="button"
                  className="coach-scan-button inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100 transition duration-300 hover:border-cyan-200/35 hover:bg-cyan-200/15 hover:shadow-[0_0_22px_rgba(51,226,255,0.16)]"
                  onClick={handleScanMyDay}
                  disabled={isCoachScanning}
                  aria-label="Scan my day"
                >
                  <span className="coach-scan-button-dot h-2 w-2 rounded-full bg-cyan-300" />
                  {isCoachScanning ? 'Scanning...' : 'Scan my day'}
                </button>
                <p className="text-xs text-slate-500">Tap to refresh insight</p>
              </div>
            </div>
          </div>
        </section>

        <section className="animate-fade-up pb-20 [animation-delay:0.24s] lg:pb-24">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
            Feature cards
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, idx) => {
              const isOpen = activeFeature === idx
              return (
              <article
                key={feature.title}
                className="animate-fade-up rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5 backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-emerald-200/35 hover:shadow-[0_0_35px_rgba(16,185,129,0.25)]"
                style={{ animationDelay: `${0.28 + idx * 0.06}s` }}
              >
                <p className="text-xs font-semibold tracking-[0.2em] text-cyan-200/80">0{idx + 1}</p>
                <button
                  type="button"
                  className="mt-3 flex w-full items-center justify-between gap-3 text-left"
                  onClick={() => setActiveFeature(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`feature-info-${idx}`}
                >
                  <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                  <span className="text-lg text-cyan-200">{isOpen ? '−' : '+'}</span>
                </button>
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-slate-400">
                  Press to learn more
                </p>
                {isOpen && (
                  <p
                    id={`feature-info-${idx}`}
                    className="animate-fade-up mt-4 rounded-xl border border-white/10 bg-black/25 p-3 text-sm leading-6 text-slate-300"
                  >
                    {feature.info}
                  </p>
                )}
              </article>
              )
            })}
          </div>
        </section>

        <section className="comparison-section animate-fade-up pb-20 [animation-delay:0.34s] lg:pb-24">
          <div className="comparison-section-header">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Built differently from traditional calorie trackers
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              PlateMate focuses on practical support, health awareness, and realistic routines - not just calorie logging.
            </p>
          </div>
          <div className="comparison-table-shell mt-8">
            <div className="comparison-table-head">
              <span>Focus</span>
              <span>PlateMate</span>
              <span>Traditional trackers</span>
            </div>
            <div className="comparison-table-body">
              {comparisons.map((row, idx) => (
                <div
                  key={row.title}
                  className="comparison-table-row animate-fade-up"
                  style={{ animationDelay: `${0.38 + idx * 0.07}s` }}
                >
                  <div className="comparison-focus-cell">
                    <span className="comparison-icon-wrap comparison-icon-wrap-sm">
                      <ComparisonIcon type={row.icon} />
                    </span>
                    <p data-label="Focus">{row.title}</p>
                  </div>
                  <p className="comparison-copy comparison-copy-plate" data-label="PlateMate">
                    {row.plateMate}
                  </p>
                  <p className="comparison-copy comparison-copy-traditional" data-label="Traditional trackers">
                    {row.traditional}
                  </p>
                </div>
            ))}
            </div>
          </div>
        </section>

        <section className="animate-fade-up pb-20 [animation-delay:0.46s] lg:pb-24">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
            Screenshot gallery
          </h2>
          <div className="real-screenshots mt-8">
            <div className="real-screenshots-grid">
            {gallery.map((shot, idx) => (
              <article
                key={shot.file}
                className="real-shot-item animate-fade-up"
                style={{ animationDelay: `${0.5 + idx * 0.08}s` }}
              >
                <p className="real-shot-label">{shot.title}</p>
                <div className="glass-card screenshot-phone screenshot-screen">
                  <img
                    className="screenshot-image"
                    src={`/screenshots/${shot.file}`}
                    alt={shot.alt}
                    loading="lazy"
                  />
                </div>
              </article>
            ))}
            </div>
          </div>
        </section>

        <section className="animate-fade-up pb-20 [animation-delay:0.58s] lg:pb-24">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
            What shift workers say
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            Real voices from frontline routines where time, energy, and consistency are hard to control.
          </p>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial, idx) => (
              <article
                key={testimonial.role}
                className="animate-fade-up rounded-[1.5rem] border border-cyan-200/15 bg-white/[0.05] p-5 backdrop-blur-2xl transition duration-300 hover:border-cyan-200/30 hover:shadow-[0_0_26px_rgba(51,226,255,0.12)]"
                style={{ animationDelay: `${0.62 + idx * 0.07}s` }}
              >
                <div className={`testimonial-speaker ${testimonial.tone === 'right' ? 'testimonial-speaker-right' : 'testimonial-speaker-left'}`}>
                  <div className="testimonial-photo-slot flex shrink-0 items-center justify-center text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-cyan-100/90">
                    {testimonial.image ? (
                      <img
                        src={testimonial.image}
                        alt={testimonial.alt}
                        className="h-full w-full rounded-[1.1rem] object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <span className="testimonial-photo-slot-label">Photo</span>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold tracking-[0.03em] text-cyan-100">{testimonial.role}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">{testimonial.shift}</p>
                  </div>
                </div>

                <div className={`testimonial-quote-bubble mt-4 ${testimonial.tone === 'right' ? 'bubble-tail-right' : 'bubble-tail-left'}`}>
                  <p className="text-sm leading-7 text-slate-200">"{testimonial.quote}"</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="animate-fade-up pb-20 [animation-delay:0.66s] lg:pb-24">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 backdrop-blur-2xl transition duration-300 hover:border-emerald-200/25 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/80">
              Creator Story
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Built by an NHS nurse and former soldier who wanted nutrition tracking to feel more human.
            </h2>
            <p className="mt-5 max-w-4xl text-base leading-8 text-slate-300 sm:text-lg">
              Built by an NHS nurse and former soldier who wanted nutrition tracking to feel more human. PlateMate Evolve was created after years of working shifts, seeing real-world health struggles, and using nutrition apps that felt cold, unrealistic, and disconnected from everyday life. Built for real people — with practical coaching, allergy awareness, medication-aware support, and realistic progress tracking that works with your routine, not against it.
            </p>
          </div>
        </section>

        <section className="animate-fade-up pb-10 [animation-delay:0.68s]">
          <div className="rounded-[2rem] border border-cyan-100/20 bg-gradient-to-br from-cyan-300/10 via-white/[0.06] to-emerald-300/10 p-8 text-center shadow-[0_0_60px_rgba(34,211,238,0.18)] backdrop-blur-2xl sm:p-10">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Ready to evolve your nutrition routine?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-300">
              Start with AI guidance that understands allergies, medications, and your actual day.
            </p>
            <a
              href="https://play.google.com/store/apps/details?id=com.georgebrennan.platemate3"
              target="_blank"
              rel="noreferrer"
              className="animate-glow mt-8 inline-flex rounded-full bg-white px-7 py-4 font-bold text-slate-950 transition hover:bg-cyan-50"
            >
              Download on Google Play
            </a>
          </div>
        </section>

        <footer className="animate-fade-up border-t border-white/10 pb-6 pt-8 text-sm text-slate-400 [animation-delay:0.72s]">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} PlateMate</p>
            <div className="flex items-center gap-5">
              <a
                href="/nightpal-privacy-policy"
                className="transition hover:text-cyan-100"
              >
                Privacy Policy
              </a>
              <a
                href="/delete-account"
                className="font-semibold text-cyan-100 transition hover:text-cyan-200"
              >
                Delete Account
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}

function NightPalPrivacyPolicyPage() {
  return (
    <main className="policy-page-shell">
      <div className="policy-ambient policy-ambient-left" aria-hidden="true" />
      <div className="policy-ambient policy-ambient-right" aria-hidden="true" />

      <div className="policy-wrap">
        <section className="policy-hero animate-fade-up">
          <p className="policy-kicker">NightPal Privacy Policy</p>
          <h1>Privacy Policy for NightPal</h1>
          <p className="policy-subtitle">
            This Privacy Policy explains how NightPal collects, uses, and protects personal information when you use the app. It is intended to support clear user disclosure and Google Play Store submission requirements.
          </p>
          <div className="policy-meta-row">
            <span className="policy-meta-pill">Last updated: June 3, 2026</span>
            <span className="policy-meta-pill">Contact: hello@platemateapp.online</span>
          </div>
        </section>

        <section className="policy-card animate-fade-up" style={{ animationDelay: '0.08s' }}>
          <h2>1. Overview</h2>
          <p>
            NightPal is designed to support personal safety features during emergencies. The app is not a replacement for emergency services. If you are in immediate danger or require urgent medical, police, or fire assistance, contact your local emergency services directly.
          </p>
        </section>

        <section className="policy-card animate-fade-up" style={{ animationDelay: '0.14s' }}>
          <h2>2. Information We Access</h2>
          <p>NightPal accesses limited personal data only to provide its emergency assistance features.</p>
          <ul className="policy-list">
            <li>Location data is collected only when the user activates emergency features.</li>
            <li>NightPal accesses trusted contacts selected by the user.</li>
            <li>NightPal may send SMS messages to trusted contacts during an emergency alert.</li>
          </ul>
        </section>

        <section className="policy-card animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <h2>3. How Information Is Used</h2>
          <p>NightPal uses the information described above solely to operate core safety functionality.</p>
          <ul className="policy-list">
            <li>Location data is used only to provide emergency assistance features.</li>
            <li>Trusted contact information is used so the user can alert selected people during an emergency event.</li>
            <li>SMS functionality is used only to deliver emergency-related alerts initiated by the user or the app’s emergency workflow.</li>
          </ul>
        </section>

        <section className="policy-card animate-fade-up" style={{ animationDelay: '0.26s' }}>
          <h2>4. Data Sharing and Sales</h2>
          <p>
            NightPal does not sell personal information. Personal data is not used for unrelated advertising purposes. Any information accessed by the app is used only as necessary to provide the app’s emergency and safety features.
          </p>
        </section>

        <section className="policy-card animate-fade-up" style={{ animationDelay: '0.32s' }}>
          <h2>5. User Choice and Control</h2>
          <ul className="policy-list">
            <li>Users can remove trusted contacts at any time within the app.</li>
            <li>Users can uninstall the app at any time.</li>
            <li>Users control whether to configure and use the app’s emergency-related permissions and features.</li>
          </ul>
        </section>

        <section className="policy-card animate-fade-up" style={{ animationDelay: '0.38s' }}>
          <h2>6. Data Retention and Security</h2>
          <p>
            NightPal is designed to minimize data use and access only the information required for emergency assistance features. Reasonable steps are taken to protect user information and limit access to what is necessary for app functionality.
          </p>
        </section>

        <section className="policy-card animate-fade-up" style={{ animationDelay: '0.44s' }}>
          <h2>7. Contact</h2>
          <p>
            If you have questions about this Privacy Policy or NightPal’s data handling practices, contact:
          </p>
          <p className="policy-contact-line">
            <a href="mailto:hello@platemateapp.online">hello@platemateapp.online</a>
          </p>
        </section>
      </div>
    </main>
  )
}

function DeleteAccountPage() {
  return (
    <main className="policy-page-shell">
      <div className="policy-ambient policy-ambient-left" aria-hidden="true" />
      <div className="policy-ambient policy-ambient-right" aria-hidden="true" />

      <div className="policy-wrap">
        <section className="policy-hero animate-fade-up">
          <p className="policy-kicker">PlateMate Account Support</p>
          <h1>Delete Your PlateMate Account</h1>
          <p className="policy-subtitle">
            If you would like your PlateMate account and associated data deleted, please email:
          </p>
          <div className="policy-meta-row">
            <span className="policy-meta-pill">
              <a href="mailto:hello@platemateapp.online?subject=Account%20Deletion%20Request">hello@platemateapp.online</a>
            </span>
            <span className="policy-meta-pill">Email subject: Account Deletion Request</span>
            <span className="policy-meta-pill">Include the email address linked to your PlateMate account</span>
          </div>
        </section>

        <section className="policy-card animate-fade-up" style={{ animationDelay: '0.08s' }}>
          <h2>Data We Delete When Applicable</h2>
          <p>
            When we receive your request, we will verify the account and delete the following where applicable:
          </p>
          <ul className="policy-list">
            <li>Your account</li>
            <li>Profile information</li>
            <li>Food diary entries</li>
            <li>Weight records</li>
            <li>Meal plans</li>
            <li>User-generated app data associated with your account</li>
          </ul>
        </section>

        <section className="policy-card animate-fade-up" style={{ animationDelay: '0.14s' }}>
          <h2>Important Information</h2>
          <p>
            Some information may be retained where required by law, fraud prevention, security, or legitimate business purposes.
          </p>
          <p>Account deletion requests will normally be processed within 30 days.</p>
        </section>
      </div>
    </main>
  )
}

export default function App() {
  const normalizedPath = window.location.pathname.replace(/\/$/, '') || '/'

  if (normalizedPath === '/delete-account') {
    return <DeleteAccountPage />
  }

  if (normalizedPath === '/nightpal-privacy-policy') {
    return <NightPalPrivacyPolicyPage />
  }

  return <PlateMateLandingPage />
}
