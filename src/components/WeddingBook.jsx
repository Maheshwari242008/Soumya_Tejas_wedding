import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function WeddingBook({ wedding, onOpen, onSkip }) {
  return <motion.section className="book-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }} aria-label="Wedding invitation cover">
    <div className="book-backdrop-ornament" aria-hidden="true">✳</div>
    <div className="intro-kicker"><span /> A NEW CHAPTER BEGINS <span /></div>
    <button className="book-stage" onClick={onOpen} aria-label="Open wedding invitation book">
      <div className="book-shadow" />
      <div className="book-object">
        <div className="book-pages" />
        <div className="book-cover">
          <div className="cover-frame"><div className="cover-corner corner-tl">❧</div><div className="cover-corner corner-tr">❧</div><div className="cover-corner corner-bl">❧</div><div className="cover-corner corner-br">❧</div>
            <div className="cover-emblem">✺</div><p className="cover-small">WITH THE BLESSINGS OF OUR FAMILIES</p><div className="cover-rule"><span />✦<span /></div>
            <h1>{wedding.bride.name}<br/><i>&</i><br/>{wedding.groom.name}</h1><p className="cover-title">WEDDING INVITATION</p>
            <div className="wax-seal">S<span>✦</span>T</div>
          </div>
        </div>
      </div>
      <span className="tap-label"><Sparkles size={14}/> Tap to open <Sparkles size={14}/></span>
    </button>
    <p className="intro-subline">A little love, a lifetime of togetherness.</p>
    <button className="skip-button" onClick={onSkip}>Skip the introduction <span>↗</span></button>
  </motion.section>
}
