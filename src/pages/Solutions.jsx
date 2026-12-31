import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Reveal, { RevealLines, Line } from '../components/Reveal.jsx'
import ParallaxImage from '../components/ParallaxImage.jsx'
import VideoBg from '../components/VideoBg.jsx'
import { I } from '../components/Navbar.jsx'
import { CORP } from '../data/site.js'
import { useCMS } from '../context/CMSContext.jsx'

function Check({ children, amber = false }) {
  return (
    <li className="flex gap-3">
      <span className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center mt-0.5 ${amber ? 'bg-amber-soft text-amber' : 'bg-sky-soft text-electric'}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5">{I.check}</svg>
      </span>
      <span className="text-[15px] text-ink2">{children}</span>
    </li>
  )
}

function Split({ id, flip, img, eyebrow, title, copy, checks, cta, amber }) {
  return (
    <section id={id} className="py-[90px] scroll-mt-24">
      <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <Reveal className={flip ? 'lg:order-2' : ''}>
          <ParallaxImage src={img} alt={title} className="rounded-[20px] shadow-[0_18px_50px_-12px_rgba(15,23,42,0.2)] aspect-[4/3]" />
        </Reveal>
        <div className={flip ? 'lg:order-1' : ''}>
          <Reveal>
            <span className={`inline-flex items-center gap-2.5 text-[12px] font-bold tracking-[0.16em] uppercase mb-4 ${amber ? 'text-amber' : 'text-electric'}`}>
              <span className={`w-[26px] h-[2px] rounded ${amber ? 'bg-amber' : 'bg-electric'}`} />{eyebrow}
            </span>
          </Reveal>
          <RevealLines className="font-display font-extrabold tracking-[-0.02em] leading-[1.1] text-[clamp(1.7rem,3vw,2.5rem)] text-ink mb-5">
            {title.split('\n').map((l, i) => <Line key={i}>{l}</Line>)}
          </RevealLines>
          <Reveal delay={0.1}><p className="text-mute text-[16px] mb-7">{copy}</p></Reveal>
          <Reveal delay={0.15}>
            <ul className="space-y-3.5 mb-8">{checks.map((c, i) => <Check key={i} amber={amber}>{c}</Check>)}</ul>
          </Reveal>
          {cta && <Reveal delay={0.2}><Link to={cta.to} className={`inline-flex font-display font-bold px-7 py-3.5 rounded-[10px] transition-all hover:-translate-y-0.5 ${amber ? 'bg-amber hover:bg-[#D97706] text-white shadow-[0_8px_20px_-6px_rgba(245,158,11,.35)]' : 'bg-electric hover:bg-electric-dark text-white shadow-[0_8px_20px_-6px_rgba(29,78,216,.35)]'}`}>{cta.label}</Link></Reveal>}
        </div>
      </div>
    </section>
  )
}

const MATRIX = [
  ['Fire Detection & Alarm', 'Addressable & conventional alarm panels, smoke/heat detectors, and manual call points', 'Detection'],
  ['Fire Suppression', 'Fire extinguishers, server room suppression systems, and hydrant accessories', 'Suppression'],
  ['Site Safety Walkthrough', 'On-site layout check for detector placement, exit signage, and extinguisher coverage', 'Assessment'],
  ['Extinguisher Supply & Setup', 'ABC dry powder, CO₂, and foam units supplied and mounted across your facility', 'Equipment'],
]

export default function Solutions() {
  const { settings } = useCMS()
  const showEsstrack = settings?.esstrack_visible !== false
  const [faqs, setFaqs] = useState([])
  const [openFaq, setOpenFaq] = useState(null)

  useEffect(() => {
    fetch('/api/v1/faqs')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.faqs) && d.faqs.length > 0) {
          setFaqs(d.faqs.filter((f) => f.is_active === 1 || f.is_active === true || f.is_active === undefined))
        }
      })
      .catch(() => { })
  }, [])
  return (
    <>
      <PageHero
        video={['./videos/hero-industrial.mp4', './videos/hero-industrial1.mp4', './videos/hero-industrial2.mp4']}
        poster="./img/hero-industrial-poster.jpg"
        crumb="Solutions" title="Engineered systems across every operational layer."
        lede="Enterprise IT, custom software, physical security, fleet telematics, battery tamper detection, and fire safety — surveyed, installed, and monitored by one accountable team."
        badges={['PTA Licensed', 'SECP Registered', '24/7 SOC']}
      />

      <Split id="physical" img="./img/monitoring-room.jpg" eyebrow="Physical security" title={'One engineered\nperimeter.'}
        copy="Dahua CCTV, intrusion alarms, walk-through screening and guard verification designed as a single integrated system."
        checks={['Site survey & camera mapping before anything is specified', 'Dahua IP/analog 2MP–5MP with 4K NVR and structured cabling', 'ESF-500 multi-zone gates + MD-3003B1 handheld screening', 'Electronic guard-tour verification with exception reporting']}
        cta={{ to: '/products', label: 'Browse the hardware' }} />

      <div className="bg-paper border-y border-line">
        <Split id="fleet" flip img="./img/fleet-highway.jpg" eyebrow={showEsstrack ? 'Fleet telematics · ESS Track' : 'Fleet telematics'} title={'Every asset,\nlive.'}
          copy="PTA-licensed GPS telematics with a human-monitored SOC, stolen-vehicle recovery and iOS/Android command apps."
          checks={['Live GPS with 4-second updates and 90-day route replay', 'Geofence zones with instant entry/exit alerts', 'Battery tamper & power-cut detection', 'SOC-verified remote immobilization and recovery ops']}
          cta={{ to: '/contact', label: 'Request tracker demo' }} />
      </div>

      <Split id="battery" img="./img/battery-tamper.jpg" eyebrow="Battery tamper detection" title={'Every battery,\nprotected.'}
        copy="Instant tamper alerts, voltage-drop monitoring, and backup power supervision for vehicles, telecom cabinets, and industrial sites."
        checks={['Immediate SMS & SOC alert on main battery disconnect or cable cut', 'Internal backup battery failover keeps tracking & telemetry live', 'Continuous voltage health and low-battery threshold alerts', 'Tamper logs with timestamp, GPS coordinates, and dispatch escalation']}
        cta={{ to: '/contact', label: 'Talk to an engineer' }} />

      <section id="fire" className="py-[90px] bg-navy text-white scroll-mt-24">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead dark amber eyebrow="Fire & life safety" title={'Practical fire protection\nfor your facility.'} lede="Fire detection alarms, suppression equipment, and on-site safety setup for offices, warehouses, and industrial sites." />
          <Reveal>
            <div className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.03]">
              <div className="hidden md:grid grid-cols-[1fr_1.6fr_1fr] bg-white/[0.05] text-[11px] font-bold tracking-[0.12em] uppercase text-slate-400">
                <div className="p-5">System</div><div className="p-5">What ESSPL delivers</div><div className="p-5">Scope</div>
              </div>
              {MATRIX.map(([s, d, std]) => (
                <div key={s} className="grid md:grid-cols-[1fr_1.6fr_1fr] border-t border-white/10 hover:bg-white/[0.04] transition-colors">
                  <div className="p-5 font-display font-bold text-white text-[15px]">{s}</div>
                  <div className="p-5 text-slate-400 text-[14px]">{d}</div>
                  <div className="p-5 font-display font-bold text-[13.5px] text-amber">{std}</div>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
            {[['A', 'Ordinary combustibles', 'Water / ABC'], ['B', 'Flammable liquids', 'Foam / CO₂'], ['C', 'Electrical', 'CO₂ / clean agent'], ['D', 'Combustible metals', 'Specialist powder'], ['K', 'Cooking oils', 'Wet chemical']].map(([c, f, a], i) => (
              <Reveal key={c} delay={i * 0.06} className="bg-white/[0.04] border border-white/10 rounded-2xl p-5">
                <div className="font-display font-extrabold text-amber text-[22px]">Class {c}</div>
                <div className="text-slate-300 text-[13px] mt-1">{f}</div>
                <div className="text-[12px] font-medium text-slate-400 mt-2">{a}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Split id="it" img="./img/it/it-server-software.jpg" eyebrow="IT &amp; Software" title={'IT infrastructure &\ncustom software.'}
        copy="Managed outsourced IT infrastructure, custom web & mobile apps with backend portals, custom ERP development, office networking, and IT auditing."
        checks={['Managed Outsourced IT Infrastructure & Office Networking', 'Mobile & Web Applications with Complete Backend Portals', 'Custom ERP Development for inventory, billing, and payroll', 'Practical IT Auditing across assets, access, and backups']}
        cta={{ to: '/it-consultancy', label: 'Explore IT services' }} />

      <div className="bg-paper border-t border-line">
        <Split id="rental" flip img="./img/cctv-engineer.jpg" eyebrow="Managed CCTV rental" title={'Reliable CCTV cameras\non monthly rental.'}
          copy="Monthly CCTV camera rental with installation, ongoing maintenance, and fast camera replacement."
          checks={['Complete camera, NVR, and cabling installation included', 'Ongoing maintenance and regular camera health checks', 'Fast replacement of any faulty camera at no repair cost', 'Fixed monthly rental plan — final quote after free site survey']}
          cta={{ to: '/contact', label: 'Get a rental quote' }} />
      </div>

      {/* ================= COMPLIANCE & ENGINEERING FAQS ================= */}
      {faqs.length > 0 && (
        <section className="py-[100px] bg-paper border-t border-line">
          <div className="max-w-[960px] mx-auto px-6">
            <SectionHead
              eyebrow="Compliance & Operations"
              title="Frequently Asked Engineering Questions"
              lede="Direct technical answers regarding PTA telematics compliance, Dahua surveillance warranties, NFPA fire inspection codes, and SLAs."
            />
            <div className="mt-10 space-y-4">
              {faqs.map((faq, i) => {
                const isOpen = openFaq === i
                return (
                  <Reveal key={faq.id || i} delay={i * 0.05} className="bg-white rounded-2xl border border-line overflow-hidden transition-all shadow-xs">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 font-display font-bold text-ink text-[17px] hover:text-electric transition-colors cursor-pointer"
                    >
                      <span className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-electric shrink-0">
                          {faq.category || 'Compliance'}
                        </span>
                        <span>{faq.question}</span>
                      </span>
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-slate-200 transition-transform ${isOpen ? 'rotate-180 bg-electric text-white border-electric' : 'text-slate-500 bg-slate-50'}`}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 text-slate-600 text-[15px] leading-relaxed border-t border-slate-100 pt-4 whitespace-pre-line">
                        {faq.answer}
                      </div>
                    )}
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <VideoBg src="./videos/city-night.mp4" poster="./img/hero-facility.jpg" className="py-[110px]">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row md:items-center gap-8 justify-between">
          <div>
            <RevealLines className="font-display font-extrabold tracking-[-0.02em] text-[clamp(1.8rem,3.4vw,2.8rem)] text-white leading-tight">
              <Line>Not sure which system fits?</Line>
            </RevealLines>
            <Reveal delay={0.1}><p className="text-slate-300 mt-3 max-w-[520px]">Start with a free threat assessment — our engineers survey your site and hand you a prioritized plan.</p></Reveal></div>
          <Reveal delay={0.15} className="flex gap-3.5 flex-wrap shrink-0">
            <Link to="/contact" className="bg-electric hover:bg-electric-dark text-white font-display font-bold px-8 py-4 rounded-[10px] transition-all hover:-translate-y-0.5">Request Security Audit</Link>
            <a href={`tel:+922134330887`} className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-display font-bold px-8 py-4 rounded-[10px] transition-all">021-34330887</a>
          </Reveal>
        </div>
      </VideoBg>
    </>
  )
}
