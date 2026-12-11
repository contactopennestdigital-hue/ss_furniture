import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiArrowDown, FiArrowRight, FiArrowUpRight, FiAward, FiCheck, FiChevronLeft, FiChevronRight, FiClock, FiCompass,
  FiHeart, FiMapPin, FiPhone, FiShield, FiStar, FiTool, FiX,
} from 'react-icons/fi'
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa'
import Navbar from './components/Navbar'
import SectionHeading from './components/SectionHeading'
import CategoryCard from './components/CategoryCard'
import Gallery from './components/Gallery'
import EnquiryForm from './components/EnquiryForm'
import WhatsAppButton from './components/WhatsAppButton'
import BackToTop from './components/BackToTop'
import { categories, faqs, imageUrl, reviews } from './data'

const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || '+919330844862').replace(/\D/g, '')
const whatsappLink = whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello S S Furniture, I would love to know more.')}` : `https://wa.me/?text=${encodeURIComponent('Hello S S Furniture, I would love to know more.')}`

const benefits = [
  { icon: FiHeart, title: 'Made by hand, made for you', text: 'Every piece gets the time and attention that thoughtful work deserves.' },
  { icon: FiCompass, title: 'Your space, your dimensions', text: 'Choose a size, finish and design that feels right at home.' },
  { icon: FiShield, title: 'Quality you can feel', text: 'Careful material choices and sturdy construction, made for everyday life.' },
]

const reasons = [
  { icon: FiMapPin, title: 'Rooted in Serampore', text: 'A local team that cares about the homes and people in our neighbourhood.' },
  { icon: FiTool, title: 'Craftsmanship first', text: 'Hand-finished details and considered construction in every piece.' },
  { icon: FiHeart, title: 'Designed around you', text: 'A helpful, collaborative process from your first idea to final details.' },
  { icon: FiAward, title: 'Materials with purpose', text: 'We focus on dependable materials and finishes made for daily living.' },
  { icon: FiClock, title: 'Clear communication', text: 'We keep you in the loop as your furniture takes shape.' },
  { icon: FiStar, title: 'Luxury, made attainable', text: 'Personalised furniture without the fuss of a big-city showroom.' },
]

const process = ['A conversation about your space', 'Thoughtful design and measurements', 'Choosing materials and finish', 'Skilled hands bring it to life', 'Finishing touches and quality check', 'Delivery and a place in your home']

function App() {
  const [dark, setDark] = useState(() => localStorage.getItem('ssf-theme') === 'dark')
  const [reviewIndex, setReviewIndex] = useState(0)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('ssf-theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FurnitureStore',
      name: 'S S Furniture',
      description: 'Premium handcrafted and custom furniture in Serampore, Hooghly.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Goswami Street',
        addressLocality: 'Serampore',
        addressRegion: 'West Bengal',
        addressCountry: 'IN',
      },
      areaServed: ['Serampore', 'Hooghly', 'Chandannagar', 'Rishra', 'Uttarpara'],
      hasMap: 'https://maps.google.com/?q=Goswami+Street,+Serampore,+Hooghly,+West+Bengal',
    }
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(schema)
    document.head.appendChild(script)
    return () => script.remove()
  }, [])

  const currentReview = reviews[reviewIndex]
  const moveReview = (direction: number) => setReviewIndex((index) => (index + direction + reviews.length) % reviews.length)

  return (
    <div id="top" className="app-shell">
      <Navbar dark={dark} toggleDark={() => setDark(!dark)} />
      <main>
        <section className="hero">
          <div className="hero-image" />
          <div className="hero-grain" />
          <div className="hero-content site-container">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, delay: .15 }}>
              <span className="hero-eyebrow"><span /> Furniture with a little more feeling</span>
              <h1>Handcrafted furniture<br />that brings <em>warmth</em> home.</h1>
              <p>Premium handcrafted and custom furniture solutions in Serampore. Built with quality, designed to last for generations.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a className="button button-gold" href="#collections">Explore furniture <FiArrowRight /></a>
                <a className="button button-glass" href={whatsappLink} target="_blank" rel="noreferrer"><FaWhatsapp /> Chat on WhatsApp</a>
              </div>
              <div className="hero-proof"><span className="proof-stars">★★★★★</span><span>Crafted with care, close to home</span><span className="proof-line" /><span>Serampore, West Bengal</span></div>
            </motion.div>
          </div>
          <div className="hero-side-note">THOUGHTFULLY MADE · LOCALLY LOVED</div>
          <a href="#about" className="scroll-cue"><span>Scroll to discover</span><FiArrowDown /></a>
          <div className="hero-index">01 <span /> 06</div>
        </section>

        <section id="about" className="section-pad bg-warm">
          <div className="site-container">
            <div className="about-grid">
              <div className="about-images">
                <motion.div className="about-main-image" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .7 }}>
                  <img src={imageUrl('photo-1620626011761-996317b8d101', 1000)} alt="Craftsman shaping a piece of natural wood" loading="lazy" />
                  <div className="image-caption"><span>01 / 03</span> Made slowly. Made to stay.</div>
                </motion.div>
                <motion.div className="about-inset" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7, delay: .2 }}>
                  <img src={imageUrl('photo-1538688525198-9b88f6f53126', 600)} alt="Warm handcrafted wooden furniture details" loading="lazy" />
                  <span className="inset-stamp">A little<br /><b>more</b><br />meaning.</span>
                </motion.div>
                <span className="about-number">S<span>S</span>F</span>
              </div>
              <div className="about-copy">
                <SectionHeading eyebrow="A neighbourhood story" title={<>Furniture that feels<br />like <em>it belongs.</em></>} description="Good furniture does more than fill a room. It holds the slow mornings, the long conversations and the everyday rituals that make a home yours." />
                <p className="mt-5 max-w-lg text-sm leading-7 text-stone-600">At S S Furniture, we bring that feeling to life through careful craftsmanship and a personal approach. From a family dining table to a wardrobe made for that one corner, every detail starts with listening to you.</p>
                <p className="mt-4 max-w-lg text-sm leading-7 text-stone-600">Proudly rooted on Goswami Street in Serampore, we combine skilled hands, dependable materials and designs made to feel at home for years to come.</p>
                <a href="#craft" className="text-link mt-7">Get to know our craft <span>↗</span></a>
                <div className="about-stats"><div><strong>Made</strong><span>with intention</span></div><i /><div><strong>Made</strong><span>for real living</span></div><i /><div><strong>Made</strong><span>in Serampore</span></div></div>
              </div>
            </div>
          </div>
        </section>

        <section id="collections" className="section-pad bg-paper">
          <div className="site-container">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading eyebrow="Find your forever piece" title="Furniture for the way you live" description="Considered designs, made for real homes. Find your starting point, then make it yours." />
              <a href="#enquiry" className="text-link mb-1">Ask about custom designs <span>↗</span></a>
            </div>
            <div className="category-grid mt-12">{categories.map((category, index) => <CategoryCard key={category.name} category={category} index={index} />)}</div>
          </div>
        </section>

        <section id="craft" className="craft-section">
          <div className="craft-photo" />
          <div className="craft-overlay" />
          <div className="site-container craft-inner">
            <div className="craft-copy">
              <span className="eyebrow text-gold">The beauty of made-by-hand</span>
              <h2 className="mt-4 font-display text-4xl leading-tight text-white sm:text-5xl">Not just furniture.<br /><em>A feeling, shaped.</em></h2>
              <p className="mt-6 max-w-lg text-base leading-7 text-white/70">A piece of furniture becomes part of your story. We make room for your ideas, your measurements and all the little details that make it yours.</p>
              <div className="benefit-grid mt-9">
                {benefits.map(({ icon: Icon, title, text }) => <div key={title} className="benefit-item"><span className="benefit-icon"><Icon /></span><div><h3>{title}</h3><p>{text}</p></div></div>)}
              </div>
              <a href="#enquiry" className="button button-gold mt-9">Let’s make something yours <FiArrowRight /></a>
            </div>
            <div className="craft-note"><span>HAND FINISHED</span><span>WITH HEART</span><i /></div>
          </div>
        </section>

        <Gallery />

        <section className="section-pad bg-warm">
          <div className="site-container">
            <div className="text-center"><SectionHeading eyebrow="The S S Furniture difference" title="Good things, built into every piece" description="A better furniture experience starts with being thoughtful at every step." centered /></div>
            <div className="reason-grid mt-14">{reasons.map(({ icon: Icon, title, text }, index) => <motion.div key={title} className="reason-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .07 }}><span className="reason-icon"><Icon /></span><span className="reason-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></motion.div>)}</div>
          </div>
        </section>

        <section id="process" className="section-pad bg-paper">
          <div className="site-container">
            <div className="process-heading"><SectionHeading eyebrow="From first thought to favourite piece" title="A thoughtful process, at every step" description="Good work takes good conversations. Here’s how your idea finds its way home." /><span className="process-seal"><FiCheck /><b>MADE<br />WITH CARE</b></span></div>
            <div className="process-track">{process.map((step, index) => <motion.div key={step} className="process-step" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }}><span className="step-count">0{index + 1}</span><span className="step-dot" /><h3>{['Consultation', 'Design planning', 'Wood selection', 'Handcrafting', 'Finishing & quality check', 'Delivery & installation'][index]}</h3><p>{step}</p></motion.div>)}</div>
          </div>
        </section>

        <section className="review-section">
          <div className="review-texture" />
          <div className="site-container review-content">
            <span className="eyebrow text-gold">Kind words from our neighbours</span>
            <div className="review-stars" aria-label={`${currentReview.rating} out of 5 stars`}>{Array.from({ length: currentReview.rating }, (_, index) => <FiStar key={index} fill="currentColor" />)}</div>
            <motion.blockquote key={currentReview.quote} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4 }}><span>“</span>{currentReview.quote}</motion.blockquote>
            <div className="review-author"><img className="review-avatar" src={imageUrl(currentReview.image, 100)} alt="Sample portrait for illustrative review" /><div><strong>{currentReview.name}</strong><span>{currentReview.location} · illustrative sample</span></div></div>
            <div className="review-controls"><span>0{reviewIndex + 1} <i /> 0{reviews.length}</span><button aria-label="Previous review" onClick={() => moveReview(-1)}><FiChevronLeft /></button><button aria-label="Next review" onClick={() => moveReview(1)}><FiChevronRight /></button></div>
            <p className="review-disclaimer">Illustrative sample content only. Replace with verified customer feedback before publishing.</p>
          </div>
          <div className="review-side-label">REAL HOMES · REAL STORIES</div>
        </section>

        <section id="enquiry" className="section-pad bg-warm">
          <div className="site-container enquiry-grid">
            <div className="enquiry-copy">
              <SectionHeading eyebrow="Your idea starts here" title={<>Let’s make<br />room for <em>you.</em></>} description="Have a corner to furnish or an idea you’d like to bring to life? Tell us a little about it. We’ll take it from there." />
              <div className="enquiry-assurance"><span><FiCheck /></span><div><strong>A real conversation, no pressure.</strong><p>We’ll get back to you to understand what you’re looking for.</p></div></div>
              <div className="enquiry-image"><img src={imageUrl('photo-1600210492493-0946911123ea', 800)} alt="A warm and inviting living space" loading="lazy" /><span>Somewhere to feel at home.</span></div>
            </div>
            <EnquiryForm />
          </div>
        </section>

        <section id="contact" className="location-section">
          <div className="location-map">
            <iframe title="Map showing S S Furniture on Goswami Street in Serampore" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Goswami%20Street%2C%20Serampore%2C%20Hooghly%2C%20West%20Bengal&t=&z=15&ie=UTF8&iwloc=&output=embed" />
            <div className="map-card"><span className="eyebrow">Right around the corner</span><h3 className="font-display text-3xl">Come say hello.</h3><p><FiMapPin /> Goswami Street, Serampore, Hooghly, West Bengal</p><span className="map-landmark">A short distance from Serampore Railway Station</span><div className="mt-5 flex flex-wrap gap-3">
              <a href={`tel:${(import.meta.env.VITE_BUSINESS_PHONE || '+919330844862').replace(/\s/g, '')}`} className="button button-dark"><FiPhone /> Call us</a>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="button button-outline"><FaWhatsapp /> WhatsApp</a>
              <a href="https://maps.google.com/?q=Goswami+Street,+Serampore,+Hooghly,+West+Bengal" target="_blank" rel="noreferrer" className="button button-outline">Directions <FiArrowUpRight /></a>
            </div></div>
          </div>
        </section>

        <section className="service-faq-section">
          <div className="site-container service-faq-grid">
            <div><SectionHeading eyebrow="A little closer to home" title="Our neighbourhood, and yours" description="S S Furniture is proud to welcome furniture enquiries from Serampore and the communities around us." /><div className="service-pills mt-8">{['Serampore', 'Hooghly', 'Chandannagar', 'Rishra', 'Uttarpara', 'Nearby areas'].map((area) => <span key={area}><FiMapPin /> {area}</span>)}</div><p className="mt-5 max-w-md text-sm leading-6 text-stone-500">Have a question about delivery to your area? <a href="#enquiry" className="text-link inline">Talk to us <span>↗</span></a></p></div>
            <div className="faq-wrap"><span className="eyebrow">Good to know</span><h2 className="mt-3 font-display text-3xl">A few things you might be wondering.</h2><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${openFaq === index ? 'open' : ''}`} key={faq.question}><button aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{faq.question}</span><i>{openFaq === index ? <FiX /> : <FiArrowDown />}</i></button>{openFaq === index && <p>{faq.answer}</p>}</div>)}</div></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="site-container">
          <div className="footer-top">
            <div className="footer-brand"><a href="#top" className="flex items-center gap-3"><img className="brand-logo footer-logo" src="/SS_Furnite_Logo.png" alt="S S Furniture logo" /><span><b className="font-display text-xl">S S Furniture</b><small>Made with care in Serampore</small></span></a><p>Thoughtful furniture, made with skilled hands and a little more heart. Proudly rooted in Serampore.</p><div className="social-links"><a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a><a href="#contact" aria-label="Instagram"><FaInstagram /></a><a href="#contact" aria-label="Facebook"><FaFacebookF /></a></div></div>
            <div className="footer-column"><b>Explore</b><a href="#about">Our story</a><a href="#collections">Furniture collections</a><a href="#gallery">Our work</a><a href="#craft">Custom furniture</a></div>
            <div className="footer-column"><b>Helpful links</b><a href="#process">How it works</a><a href="#contact">Visit our showroom</a><a href="#enquiry">Get in touch</a><a href="https://maps.google.com/?q=Goswami+Street,+Serampore,+Hooghly,+West+Bengal" target="_blank" rel="noreferrer">Get directions ↗</a></div>
            <div className="footer-column footer-contact"><b>Come find us</b><span>S S Furniture</span><span>Goswami Street, Serampore</span><span>Hooghly, West Bengal</span><span>Near Serampore Railway Station</span><a href="#enquiry" className="text-link !mt-2">Start a conversation ↗</a></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} S S Furniture. Made with care in Serampore.</span><span>Furniture for a home that feels like yours.</span><a href="#top">Back to the top ↑</a></div>
        </div>
      </footer>
      <WhatsAppButton />
      <BackToTop />
    </div>
  )
}

export default App
