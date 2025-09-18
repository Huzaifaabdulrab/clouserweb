import Image from 'next/image'
import { Zap, Wrench, Truck, CheckCircle2, ClipboardList, FileText, Headphones, ArrowRight } from 'lucide-react'
import IndustriesGrid from '../components/IndustriesGrid'
import NavBar from '../components/NavBar'
import EnhancedTestimonialCarousel from '../components/EnhancedTestimonialCarousel'
import SocialProof from '../components/SocialProof'
import ProductConfigurator from '../components/ProductConfigurator'
import PricingCalculator from '../components/PricingCalculator'
import { IndustryShowcase } from '../components/MasonryGrid'
import { ResponsiveImage, imageSizes } from '../components/OptimizedImage'
import ContactForm from '../components/ContactForm'
import KpiBand from '../components/KpiBand'
import LogoWall from '../components/LogoWall'
import AboutSection from '../components/AboutSection'
import StickyCTA from '../components/StickyCTA'
import Reveal from '../components/Reveal'
import Footer from '../components/Footer'
import AnimatedSection from '../components/AnimatedSection'
import MagneticButton from '../components/MagneticButton'
import ParallaxBackground, { ParallaxElement } from '../components/ParallaxBackground'
import { ServiceCardSkeleton } from '../components/LoadingSkeleton'
import SmoothScroll from '../components/SmoothScroll'
import SectionDivider from '../components/SectionDivider'
import CertificationsBand from '../components/CertificationsBand'
import Ripple from '../components/Ripple'
import { BackgroundGrid, NoiseOverlay } from '../components/Backgrounds'

export default function HomePage() {
  return (
    <main id="main">
      <SmoothScroll />
      <NavBar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        {/* Parallax animated background elements */}
        <ParallaxBackground speed={0.3} className="absolute inset-0 -z-10">
          <ParallaxElement speed={0.2} direction="down">
            <div className="absolute top-0 -left-4 w-72 h-72 bg-ink-600/25 rounded-full mix-blend-multiply filter blur-xl opacity-90 animate-blob"></div>
          </ParallaxElement>
          <ParallaxElement speed={0.4} direction="up">
            <div className="absolute top-0 -right-4 w-72 h-72 bg-ink-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-90 animate-blob animation-delay-2000"></div>
          </ParallaxElement>
          <ParallaxElement speed={0.1} direction="left">
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-ink-400/25 rounded-full mix-blend-multiply filter blur-xl opacity-90 animate-blob animation-delay-4000"></div>
          </ParallaxElement>
        </ParallaxBackground>

        {/* Unified background layers */}
        <BackgroundGrid size={32} color="#0f172a" opacity={0.022} />
        <NoiseOverlay opacity={0.035} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24 sm:py-32">
          <Reveal>
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-ink-600/10 to-ink-500/10 dark:from-ink-600/15 dark:to-ink-500/15 text-ink-700 dark:text-ink-300 text-sm font-semibold mb-8 border border-ink-500/30 dark:border-ink-600/30">
              Empowering Startups, Freelancers & Digital Products
            </div>

            {/* Main headline */}
            <h1 className="text-ink dark:text-white text-5xl sm:text-6xl lg:text-7xl font-black leading-tight tracking-tight">
              <span className="bg-gradient-to-r from-ink via-slate-800 to-ink dark:from-white dark:via-slate-200 dark:to-white bg-clip-text text-transparent">
                Clouser
              </span>
              <br />
              <span className="bg-gradient-to-r from-ink-700 via-ink-600 to-ink-500 bg-clip-text text-transparent">
                Startups • Products • Freelancing
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-8 text-slate-600 dark:text-slate-300 text-xl sm:text-2xl leading-relaxed max-w-2xl mx-auto font-medium">
              We build digital products, support startups, and provide expert freelancing services worldwide.
              With Clouser Web, you can <span className="text-ink-600 dark:text-ink-500 font-semibold">launch faster</span>,
              <span className="text-ink-500 font-semibold"> scale smarter</span>, and
              <span className="text-ink-600 dark:text-ink-500 font-semibold"> succeed globally</span>.
            </p>

            {/* Key benefits */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left sm:text-center">
              {[
                { Icon: Zap, text: 'Fast Launch', desc: 'From idea to product quickly' },
                { Icon: Wrench, text: 'Custom Solutions', desc: 'Tailored for your needs' },
                { Icon: Truck, text: 'Global Reach', desc: 'Work with clients worldwide' }
              ].map(({ Icon, text, desc }, i) => (
                <div
                  key={i}
                  className="flex sm:flex-col items-start sm:items-center gap-3 p-6 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur border border-slate-200/50 dark:border-slate-700/50 hover:bg-white/80 dark:hover:bg-slate-800/80 transition-all duration-200"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-ink-500/10 text-ink-600 dark:bg-ink-600/10 dark:text-ink-500">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className="font-semibold text-ink dark:text-white">{text}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
              <MagneticButton
                href="#contact"
                className="bg-ink-600 hover:bg-ink-700 text-white px-8 py-4 rounded-xl font-semibold shadow-depth-2 hover:shadow-depth-3 transition-all duration-300"
              >
                Start Your Project
              </MagneticButton>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-600 text-ink dark:text-white font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                View Our Work
              </a>
            </div>

            {/* Trust indicators */}
            <div className="mt-10 flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                Trusted by Startups
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-500" />
                Freelancers Community
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purple-500" />
                Product Innovation
              </div>
            </div>
          </Reveal>
        </div>

      </section>

      {/* KPI Band */}
      <section aria-label="Key performance indicators" className="bg-white dark:bg-slate-950">
        <KpiBand />
      </section>

      <SectionDivider className="my-8" />

      {/* Industry Imagery Strip */}
      <section className="relative py-10 bg-white dark:bg-slate-950">
        <BackgroundGrid size={28} color="#0f172a" opacity={0.015} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: 'Oil & Gas', img: '/images/industries/oil-gas.svg' },
              { title: 'Utilities', img: '/images/industries/utilities.svg' },
              { title: 'Aerospace', img: '/images/industries/aerospace.svg' },
              { title: 'MRO', img: '/images/industries/mro.svg' },
            ].map((it, i) => (
              <div key={i} tabIndex={0} className="relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-slate-200 dark:ring-slate-800 group transition-transform duration-300 hover:-translate-y-1 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950">
                <Image src={it.img} alt={it.title} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-600/60 via-ink-600/0 to-transparent" />
                <div className="absolute bottom-3 left-3 text-white text-sm font-medium">{it.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services / Industries */}
      <section id="services" className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 scroll-mt-24">
        {/* Subtle grid background */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03] dark:opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #0f172a 1px, transparent 0)', backgroundSize: '28px 28px' }}
          aria-hidden
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection direction="up" delay={0.2}>
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="text-ink dark:text-white text-3xl sm:text-4xl font-extrabold tracking-tight">
                  ink Markets We Serve
                </h2>
                <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-ink-700 via-ink-600 to-ink-500" aria-hidden />
                <p className="mt-3 text-slate-600/90 dark:text-slate-300/90 tracking-wide">Specialized representation and supply for demanding ink applications.</p>
              </div>
              <MagneticButton
                href="#contact"
                className="hidden sm:inline-flex px-4 py-2 rounded-md border border-slate-300 dark:border-slate-600 text-ink dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                strength={0.2}
              >
                Talk to a Specialist
              </MagneticButton>
            </div>
          </AnimatedSection>

          <AboutSection />

          <IndustriesGrid />

          {/* Centered CTA */}
          <div className="mt-12 flex justify-center">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-xl px-6 py-3 bg-gradient-to-r from-ink-700 via-ink-600 to-ink-500 text-white font-semibold shadow-depth-2 hover:shadow-depth-3 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500/60 ring-offset-2 ring-offset-white dark:ring-offset-slate-950">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 5h4l2 4v3l-2 2v2h4l2 2h4" strokeLinecap="round" strokeLinejoin="round" /><path d="M15 7a3 3 0 110 6" className="opacity-30" fill="currentColor" /></svg>
              Talk to a Specialist
            </a>
          </div>
        </div>
      </section>



      {/* How We Work */}
      <section className="py-16 sm:py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-ink dark:text-white text-2xl sm:text-3xl font-bold tracking-tight">Get Started Today</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Ready to discuss your project? Our team is here to help with expert guidance and competitive pricing.</p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-2 rounded-full border border-green-200/70 dark:border-green-900/40 bg-green-50/80 dark:bg-green-900/20 px-3 py-1 text-green-800 dark:text-green-300">
                <CheckCircle2 className="h-4 w-4" />
                Free consultation
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 dark:border-blue-900/40 bg-blue-50/80 dark:bg-blue-900/20 px-3 py-1 text-blue-800 dark:text-blue-300">
                <CheckCircle2 className="h-4 w-4" />
                No obligation quote
              </span>
            </div>
          </Reveal>
          {/* Vertical timeline */}
          <div className="mt-10 relative">
            <div className="absolute left-5 sm:left-6 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800" aria-hidden />
            <ol className="space-y-10" aria-label="Project process timeline">
              <li className="relative pl-14 sm:pl-16">
                <span className="absolute left-2 sm:left-3 top-0 grid h-8 w-8 place-items-center rounded-full bg-ink-600 text-white text-sm font-bold shadow-depth-2">1</span>
                <div tabIndex={0} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/40 backdrop-blur p-6 hover:shadow-soft transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500/50 ring-offset-2 ring-offset-white dark:ring-offset-slate-950">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-ink-50 text-ink-700 grid place-content-center"><FileText className="h-5 w-5" /></div>
                    <div>
                      <h3 className="text-ink dark:text-white font-semibold">Consult</h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">We clarify requirements, constraints, and timelines.</p>
                    </div>
                  </div>
                </div>
              </li>
              <li className="relative pl-14 sm:pl-16">
                <span className="absolute left-2 sm:left-3 top-0 grid h-8 w-8 place-items-center rounded-full bg-ink-600 text-white text-sm font-bold shadow-depth-2">2</span>
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/40 backdrop-blur p-6 hover:shadow-soft transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-ink-50 text-ink-700 grid place-content-center"><ClipboardList className="h-5 w-5" /></div>
                    <div>
                      <h3 className="text-ink dark:text-white font-semibold">Specify</h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">We match products to your application and compliance needs.</p>
                    </div>
                  </div>
                </div>
              </li>
              <li className="relative pl-14 sm:pl-16">
                <span className="absolute left-2 sm:left-3 top-0 grid h-8 w-8 place-items-center rounded-full bg-ink-600 text-white text-sm font-bold shadow-depth-2">3</span>
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/40 backdrop-blur p-6 hover:shadow-soft transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-lg bg-ink-50 text-ink-700 grid place-content-center"><Headphones className="h-5 w-5" /></div>
                    <div>
                      <h3 className="text-ink dark:text-white font-semibold">Deliver</h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">We coordinate logistics for reliable, on-time delivery.</p>
                    </div>
                  </div>
                </div>
              </li>
            </ol>
            <div className="mt-10 flex justify-center">
              <MagneticButton href="#contact" className="px-6 py-3 rounded-lg bg-ink-600 hover:bg-ink-700 text-white font-semibold shadow-depth-2 hover:shadow-depth-3 transition">
                Book a Consultation
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="case-studies" className="relative py-16 sm:py-20 bg-slate-25 dark:bg-slate-900 scroll-mt-24">
        <BackgroundGrid size={32} color="#0f172a" opacity={0.018} />
        <NoiseOverlay opacity={0.02} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-ink text-2xl sm:text-3xl font-bold tracking-tight">ink Case Studies</h2>
            <p className="mt-2 text-slate-600">Real results for departments, first responders, and OEMs.</p>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              {
                title: 'Utility retrofit improves safety and uptime',
                img: '/images/case-studies/utilities.svg',
                tag: 'Utilities'
              }, {
                title: 'Manufacturing line retool accelerates throughput',
                img: '/images/case-studies/manufacturing.svg',
                tag: 'Manufacturing'
              }
            ].map((c, i) => (
              <Reveal key={i}>
                <article tabIndex={0} className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/40 backdrop-blur shadow-soft hover:shadow-glass hover:-translate-y-0.5 transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950">
                  <div className="relative aspect-[16/9]">
                    <Image src={c.img} alt={c.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center rounded-md bg-ink-600/80 text-white text-xs px-2 py-1 backdrop-blur-sm">{c.tag}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-ink font-semibold">{c.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">Outcome-focused engagements with measurable results.</p>
                    <a aria-label={`Learn more about case study: ${c.title}`} href="#contact" className="mt-4 inline-flex items-center gap-1.5 text-ink-700 hover:text-ink-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500/50 ring-offset-2 ring-offset-white dark:ring-offset-slate-950 rounded-md px-1 -mx-1">
                      Learn more
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <AnimatedSection direction="up" className="relative py-16 bg-slate-50 dark:bg-slate-900/50">
        <BackgroundGrid size={34} color="#0f172a" opacity={0.012} />
        <NoiseOverlay opacity={0.02} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SocialProof />
        </div>
      </AnimatedSection>

      {/* Clients / Testimonials */}
      <AnimatedSection direction="up" className="relative py-20 bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
        <BackgroundGrid size={36} color="#0f172a" opacity={0.012} />
        <NoiseOverlay opacity={0.018} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnhancedTestimonialCarousel />
        </div>
      </AnimatedSection>

      {/* Industry Showcase with Masonry Layout */}
      <IndustryShowcase />

      {/* Pricing Calculator */}
      <AnimatedSection direction="up" className="relative py-20 bg-white dark:bg-slate-950">
        <BackgroundGrid size={32} color="#0f172a" opacity={0.012} />
        <NoiseOverlay opacity={0.02} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Get Instant Pricing
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Configure your requirements and get immediate pricing estimates
            </p>
          </div>
          <PricingCalculator />
        </div>
      </AnimatedSection>

      {/* Clients / Testimonials */}
      <section id="clients" className="py-16 sm:py-20 bg-white dark:bg-slate-950 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-ink text-2xl sm:text-3xl font-bold tracking-tight">Trusted by ink Industry Leaders</h2>
              <p className="mt-2 text-slate-600">Selected testimonials and brand partners.</p>
            </div>
          </div>

          <div className="mt-10">
            <LogoWall />
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="py-16 sm:py-20 bg-gradient-to-b from-white dark:from-slate-950 to-slate-25 dark:to-slate-900 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl p-8 sm:p-12 bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 border border-slate-200/80 dark:border-slate-700/60 shadow-soft">
            <div className="grid lg:grid-cols-3 gap-10 items-center">
              <div className="lg:col-span-2">
                <h2 className="text-ink text-2xl sm:text-3xl font-bold tracking-tight">Ready to outfit your department?</h2>
                <p className="mt-3 text-slate-600">Tell us what you need. We’ll quote compliant, brand‑specified ink equipment fast.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="mailto:info@shur-sales.com" className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-ink-600 text-white font-medium shadow-depth-2 hover:shadow-depth-3 hover:bg-ink-700 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500/60 ring-offset-2 ring-offset-white dark:ring-offset-slate-950">Get in Touch</a>
                  <a href="#" className="relative overflow-hidden inline-flex items-center justify-center px-5 py-3 rounded-md border border-slate-300/80 dark:border-slate-600 text-ink dark:text-white font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-500/50 ring-offset-2 ring-offset-white dark:ring-offset-slate-950">
                    Request Department Quote
                    <Ripple />
                  </a>
                </div>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <StickyCTA />
      <Footer />
    </main>
  )
}
