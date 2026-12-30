import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { I } from '../components/Navbar.jsx'
import { CORP } from '../data/site.js'
import { useCMS } from '../context/CMSContext.jsx'

const ESS_TRACK_LOGIN_URL = 'https://esstrack.esspl.com.pk/login'

function ESSTrackCard() {
  const { settings } = useCMS()
  const showEsstrack = settings?.esstrack_visible !== false
  return (
    <Reveal className="bg-white border border-line rounded-[22px] shadow-[0_12px_36px_-12px_rgba(15,23,42,0.08)] overflow-hidden flex flex-col">
      <div className="p-7 sm:p-8 pb-0">
        <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-electric block mb-2">
          Fleet Tracking
        </span>
        <h3 className="font-display font-extrabold text-ink text-[23px] mb-2 tracking-tight">
          ESS Track Client Portal
        </h3>
        <p className="text-mute text-[14.5px] leading-relaxed">
          Sign in to the fleet dashboard to view vehicle locations, route history, and alerts.
        </p>
      </div>

      <div className="p-7 sm:p-8 flex flex-col gap-6 flex-1">
        <div className="bg-paper border border-line rounded-2xl p-5 flex flex-col gap-3">
          <a
            href={ESS_TRACK_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-electric hover:bg-electric-dark text-white font-display font-bold text-[15px] rounded-[10px] py-3.5 px-5 transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            <span>Open ESS Track Login</span>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
          {showEsstrack && (
            <Link
              to="/ess-track"
              className="w-full bg-white hover:bg-slate-50 border border-line text-ink2 font-display font-semibold text-[13.5px] rounded-[10px] py-2.5 px-4 transition-colors flex items-center justify-center"
            >
              View ESS-Track Plans &amp; Hardware
            </Link>
          )}
        </div>

        <div className="space-y-2.5">
          <span className="text-[11.5px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Available in Portal
          </span>
          {[
            'Live vehicle location and trip history',
            'Geofence and speed notifications',
            'Fuel and sensor activity reports',
            'Web and mobile app access',
          ].map((f) => (
            <div key={f} className="flex gap-2.5 text-[13.5px] text-ink2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 text-electric shrink-0 mt-0.5">
                {I.check}
              </svg>
              <span>{f}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-line flex items-center justify-between gap-2 text-[12.5px] text-mute flex-wrap">
          <span>Need login credentials?</span>
          <a href="tel:+922134330887" className="text-electric font-semibold hover:underline">
            021-34330887-89
          </a>
        </div>
      </div>
    </Reveal>
  )
}

function SupportDeskCard() {
  return (
    <Reveal className="bg-white border border-line rounded-[22px] shadow-[0_12px_36px_-12px_rgba(15,23,42,0.08)] overflow-hidden flex flex-col">
      <div className="p-7 sm:p-8 pb-0">
        <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-amber-700 block mb-2">
          Service &amp; Maintenance
        </span>
        <h3 className="font-display font-extrabold text-ink text-[23px] mb-2 tracking-tight">
          Technical Support Desk
        </h3>
        <p className="text-mute text-[14.5px] leading-relaxed">
          Contact our support team to report equipment issues, request maintenance, or update account details.
        </p>
      </div>

      <div className="p-7 sm:p-8 flex flex-col gap-6 flex-1">
        <div className="bg-paper border border-line rounded-2xl p-5 flex flex-col gap-3">
          <a
            href={`mailto:${CORP.emails.contact}?subject=Technical%20Support%20Request`}
            className="w-full bg-navy hover:bg-navy2 text-white font-display font-bold text-[15px] rounded-[10px] py-3.5 px-5 transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">{I.mail}</svg>
            <span>Email Support Desk</span>
          </a>
          <a
            href={CORP.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-white hover:bg-slate-50 border border-line text-ink2 font-display font-semibold text-[13.5px] rounded-[10px] py-2.5 px-4 transition-colors flex items-center justify-center gap-2"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-emerald-600">{I.wa}</svg>
            <span>Message on WhatsApp</span>
          </a>
        </div>

        <div className="space-y-2.5">
          <span className="text-[11.5px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Support Scope
          </span>
          {[
            'CCTV, NVR, and camera servicing',
            'GPS tracker inspection and troubleshooting',
            'Scheduled preventive maintenance visits',
            'Portal user setup and password resets',
          ].map((f) => (
            <div key={f} className="flex gap-2.5 text-[13.5px] text-ink2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 text-electric shrink-0 mt-0.5">
                {I.check}
              </svg>
              <span>{f}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-line flex items-center justify-between gap-2 text-[12.5px] text-mute flex-wrap">
          <span>24/7 dispatch line:</span>
          <a href="tel:+922134330887" className="text-electric font-semibold hover:underline">
            021-34330887-89
          </a>
        </div>
      </div>
    </Reveal>
  )
}

export default function Portal() {
  return (
    <>
      <PageHero
        image="./img/soc-wall.jpg"
        crumb="Client Portal"
        title="Client Access & Support"
        lede="Sign in to your fleet tracking portal or reach our support team for service and account assistance."
        badges={['ESS Track', 'Technical Support', 'Account Access']}
      />

      <section className="py-[72px] bg-paper">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            <ESSTrackCard />
            <SupportDeskCard />
          </div>

          <Reveal className="mt-8 bg-white border border-line rounded-2xl p-7 sm:p-8 flex flex-col md:flex-row md:items-center gap-6 justify-between shadow-xs">
            <div className="max-w-xl">
              <span className="text-[11.5px] font-bold text-electric uppercase tracking-[0.14em] block mb-1.5">
                Account Setup
              </span>
              <h3 className="font-display font-bold text-ink text-[20px] mb-1.5">
                Need credentials or additional user access?
              </h3>
              <p className="text-mute text-[14.5px] m-0 leading-relaxed">
                Client accounts are managed by our operations desk. Reach out at{' '}
                <a href={`mailto:${CORP.emails.contact}`} className="text-electric font-semibold hover:underline">
                  {CORP.emails.contact}
                </a>{' '}
                or call{' '}
                <a href="tel:+922134330887" className="text-ink font-semibold hover:underline">
                  +92 21 34330887-89
                </a>{' '}
                to request access.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="bg-electric hover:bg-electric-dark text-white font-display font-bold text-[14px] px-6 py-3 rounded-[10px] transition-colors"
              >
                Contact Support
              </Link>
              <a
                href="tel:+922134330887"
                className="bg-paper hover:bg-slate-200/70 text-ink font-display font-bold text-[14px] px-5 py-3 rounded-[10px] border border-line transition-colors"
              >
                021-34330887
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
