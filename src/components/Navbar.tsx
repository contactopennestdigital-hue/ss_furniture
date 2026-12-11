import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'

type Props = { dark: boolean; toggleDark: () => void }

const links = [
  ['Our story', '#about'],
  ['Collections', '#collections'],
  ['Craftsmanship', '#craft'],
  ['Visit us', '#contact'],
]

export default function Navbar({ dark, toggleDark }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav className="nav-glass mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
        <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3" aria-label="S S Furniture home">
          <img className="brand-logo" src="/SS_Furnite_Logo.png" alt="S S Furniture logo" />
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-wide">S S Furniture</span>
            <span className="mt-0.5 block text-[9px] uppercase tracking-[.22em] opacity-60">Made with care in Serampore</span>
          </span>
        </Link>
        <div className="hidden items-center gap-8 lg:flex">
          {links.map(([label, href]) => <a key={href} href={href} className="nav-link">{label}</a>)}
          <button onClick={toggleDark} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} className="icon-button">{dark ? <FiSun /> : <FiMoon />}</button>
          <a className="button button-dark !px-5 !py-3 !text-xs" href="#enquiry">Start a conversation <span aria-hidden>↗</span></a>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <button onClick={toggleDark} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} className="icon-button"><span className="sr-only">Toggle theme</span>{dark ? <FiSun /> : <FiMoon />}</button>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} className="icon-button">{menuOpen ? <FiX /> : <FiMenu />}</button>
        </div>
      </nav>
      <AnimatePresence>
        {menuOpen && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="nav-mobile lg:hidden">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<span>↗</span></a>)}
          <a href="#enquiry" onClick={() => setMenuOpen(false)} className="button button-dark mt-3 justify-center">Start a conversation <span>↗</span></a>
        </motion.div>}
      </AnimatePresence>
    </header>
  )
}
