import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Pinned horizontal-scroll gallery on desktop/tablet (>=768px);
 * natural touch-swipe snap carousel on mobile (<768px).
 */
export default function HorizontalScrub({ eyebrow, title, panels }) {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const barRef = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current
      const getDist = () => track.scrollWidth - window.innerWidth
      gsap.to(track, {
        x: () => -getDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getDist()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`
          },
        },
      })
      gsap.utils.toArray('.hscrub-img').forEach((img) => {
        gsap.fromTo(img, { xPercent: -8 }, {
          xPercent: 8, ease: 'none',
          scrollTrigger: { trigger: img.closest('.hscrub-panel'), start: 'left right', end: 'right left', scrub: true },
        })
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-navy text-white overflow-hidden">
      <div className="py-16 md:py-0 md:h-screen flex flex-col justify-center md:pt-20 lg:pt-24 md:pb-6">
        <div className="max-w-[1280px] mx-auto px-6 w-full mb-6">
          <div className="flex items-center justify-between gap-4 flex-wrap mb-3">
            <span className="inline-flex items-center text-[12px] font-bold tracking-[0.16em] uppercase text-electric">
              {eyebrow}
            </span>
            <span className="hidden md:inline-flex items-center gap-2 text-slate-400 text-[12px] font-medium tracking-wider uppercase">
              <span>Scroll to scrub</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5 text-electric">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
            <span className="md:hidden text-slate-400 text-[11.5px] font-medium tracking-wider uppercase">
              Swipe →
            </span>
          </div>
          <h2 className="font-display font-extrabold tracking-[-0.02em] leading-[1.08] text-[clamp(1.7rem,3.2vw,2.7rem)] text-white max-w-[760px]">{title}</h2>
        </div>

        <div className="overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory md:snap-none">
          <div ref={trackRef} className="flex gap-4 sm:gap-6 px-6 w-max will-change-transform items-stretch">
            {panels.map((p, i) => (
              <article key={i} className="hscrub-panel snap-start relative w-[82vw] sm:w-[70vw] md:w-[50vw] lg:w-[38vw] shrink-0 rounded-2xl overflow-hidden border border-white/10 bg-navy2">
                <div className="overflow-hidden h-[220px] sm:h-[300px] md:h-[44vh]">
                  <img src={p.img} alt={p.title} className="hscrub-img w-full md:w-[116%] max-w-none h-full object-cover md:-ml-[8%]" loading="lazy" />
                </div>
                <div className="p-5 sm:p-7">
                  <span className="text-[11.5px] sm:text-[12px] text-amber font-bold tracking-wider uppercase">{p.tag}</span>
                  <h3 className="font-display font-bold text-[19px] sm:text-[22px] text-white mt-1.5 mb-2">{p.title}</h3>
                  <p className="text-slate-400 text-[14px] sm:text-[14.5px] leading-relaxed">{p.text}</p>
                </div>
                <span className="absolute top-4 right-5 font-display font-extrabold text-[15px] text-white/30">0{i + 1}</span>
              </article>
            ))}
            <div className="w-2 md:w-[10vw] shrink-0" />
          </div>
        </div>

        <div className="hidden md:block max-w-[1280px] mx-auto px-6 w-full mt-8">
          <div className="h-[2px] bg-white/10 rounded overflow-hidden">
            <div ref={barRef} className="h-full bg-electric origin-left" style={{ transform: 'scaleX(0)' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
