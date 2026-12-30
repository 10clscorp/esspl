import { Link } from 'react-router-dom'
import { useCMS } from '../context/CMSContext.jsx'

export const SERVICES_MARQUEE = [
  {
    num: '01',
    name: 'MANAGED IT & NOC INFRASTRUCTURE',
    subtitle: 'SERVER ADMINISTRATION, FIREWALLS & VPN',
    tag: '24/7 SLA SUPPORT',
    to: '/it-consultancy#managed-it',
  },
  {
    num: '02',
    name: 'CUSTOM SOFTWARE & CLIENT PORTALS',
    subtitle: 'B2B WEB PLATFORMS, APIS & INTEGRATIONS',
    tag: 'REACT · NODE · PYTHON',
    to: '/it-consultancy#software-house',
  },
  {
    num: '03',
    name: 'ENTERPRISE ERP & SUPPLY CHAIN',
    subtitle: 'INVENTORY, PROCUREMENT & PAYROLL SYNC',
    tag: 'MODULAR ERP',
    to: '/it-consultancy#erp',
  },
  {
    num: '04',
    name: 'CLOUD, VIRTUALIZATION & DBA',
    subtitle: 'VMWARE, PROXMOX, POSTGRESQL & AUDITS',
    tag: 'HIGH AVAILABILITY',
    to: '/it-consultancy#cloud-db',
  },
  {
    num: '05',
    name: 'INTEGRATED PHYSICAL SECURITY',
    subtitle: 'DAHUA IP CCTV & PERIMETER ENGINEERING',
    tag: 'DESIGN & INSTALLATION',
    to: '/solutions#physical',
  },
  {
    num: '06',
    name: 'FLEET TELEMATICS & GPS COMMAND',
    subtitle: 'PTA-LICENSED SATELLITE TRACKING & RECOVERY',
    tag: '24/7 LIVE TRACKING',
    to: '/ess-track',
  },
  {
    num: '07',
    name: 'FUEL & GENERATOR MONITORING',
    subtitle: 'ULTRASONIC SENSING & THEFT LOGIC',
    tag: 'ULTRASONIC MONITORING',
    to: '/solutions#fuel',
  },
  {
    num: '08',
    name: 'NFPA FIRE & LIFE SAFETY',
    subtitle: 'ADDRESSABLE DETECTION & GAS SUPPRESSION',
    tag: 'NFPA COMPLIANT',
    to: '/solutions#fire',
  },
]

export default function Marquee() {
  const { settings } = useCMS()
  const showEsstrack = settings?.esstrack_visible !== false
  const items = showEsstrack ? SERVICES_MARQUEE : SERVICES_MARQUEE.filter(i => i.to !== '/ess-track')

  return (
    <div
      className="relative z-10 w-full bg-[#0B192C] border-y border-white/[0.08] overflow-hidden py-6 md:py-8 lg:py-10 select-none"
      aria-label="ESSPL Services Platform Marquee"
    >
      {/* Custom Keyframe Animation for Kinetic Marquee */}
      <style>{`
        @keyframes servicesKineticMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .services-marquee-track {
          display: flex;
          width: max-content;
          animation: servicesKineticMarquee 48s linear infinite;
        }
        .services-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Subtle Edge Dissolve Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 md:w-32 z-10 bg-gradient-to-r from-[#0B192C] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 md:w-32 z-10 bg-gradient-to-l from-[#0B192C] to-transparent" />

      {/* Infinite Seamless Scrolling Track (Duplicated for Gapless Loop) */}
      <div className="services-marquee-track will-change-transform whitespace-nowrap">
        {/* Set 1 */}
        <div className="flex items-center gap-14 md:gap-20 lg:gap-28">
          {items.map((item, idx) => (
            <Link
              key={`set1-${idx}`}
              to={item.to}
              className="group flex items-center gap-4 text-left whitespace-nowrap py-1 transition-all shrink-0 cursor-pointer"
            >
              {/* Service Title (Giant Kinetic Typographic Scale) */}
              <span className="font-display font-extrabold text-[28px] sm:text-[42px] md:text-[58px] lg:text-[72px] tracking-tighter uppercase text-[#F5F4F1] group-hover:text-[#38BDF8] transition-colors leading-none">
                {item.name}
              </span>

              {/* Spec Tag */}
              <span className="hidden sm:inline-flex text-[12px] md:text-[13px] text-white/50 uppercase tracking-wider font-semibold group-hover:text-[#38BDF8] transition-colors">
                {item.tag}
              </span>
            </Link>
          ))}
        </div>

        {/* Set 2 (Exact Duplicate for Seamless Loop) */}
        <div className="flex items-center gap-14 md:gap-20 lg:gap-28 ml-14 md:ml-20 lg:ml-28">
          {items.map((item, idx) => (
            <Link
              key={`set2-${idx}`}
              to={item.to}
              className="group flex items-center gap-4 text-left whitespace-nowrap py-1 transition-all shrink-0 cursor-pointer"
            >
              {/* Service Title (Giant Kinetic Typographic Scale) */}
              <span className="font-display font-extrabold text-[28px] sm:text-[42px] md:text-[58px] lg:text-[72px] tracking-tighter uppercase text-[#F5F4F1] group-hover:text-[#38BDF8] transition-colors leading-none">
                {item.name}
              </span>

              {/* Spec Tag */}
              <span className="hidden sm:inline-flex text-[12px] md:text-[13px] text-white/50 uppercase tracking-wider font-semibold group-hover:text-[#38BDF8] transition-colors">
                {item.tag}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
