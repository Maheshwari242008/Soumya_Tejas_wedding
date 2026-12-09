import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Heart, Sparkles } from 'lucide-react'

export default function HiddenBlessing({ wedding }) {
  const [open,setOpen]=useState(false)
  return <section className="section blessing-section" id="blessing">
    <div className="section-eyebrow">A LITTLE SOMETHING FROM THE HEART</div><h2>A little blessing for <em>our new beginning</em></h2>
    <p className="section-lede">Some wishes are too precious to leave unopened.</p>
    <motion.button className={`blessing-ornament ${open?'is-open':''}`} onClick={()=>setOpen(v=>!v)} whileHover={{y:-4}} whileTap={{scale:.97}} aria-expanded={open} aria-label={open?'Close the blessing':'Open the hidden wedding blessing'}>
      <span className="ornament-ring ring-one"/><span className="ornament-ring ring-two"/><span className="lotus">❋</span><Heart className="ornament-heart" size={24}/><span className="ornament-caption">{open?'A wish for forever':'Tap to unfold a blessing'}</span>
    </motion.button>
    <AnimatePresence>{open && <motion.div className="blessing-letter" initial={{opacity:0,y:18,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:10}} transition={{duration:.45}}>
      <div className="letter-top">✦ &nbsp; A WISH FOR THE TWO OF YOU &nbsp; ✦</div><p className="letter-message">{wedding.blessing}</p><div className="letter-divider">❧ <span>✦</span> ❧</div><p className="letter-hidden">{wedding.hiddenMessage}</p><div className="letter-signoff">With love & blessings,<br/><strong>{wedding.bride.name} & {wedding.groom.name}</strong></div>
      <button className="button button-outline" onClick={()=>setOpen(false)}><ArrowLeft size={15}/> Back to invitation</button>
    </motion.div>}</AnimatePresence>
    {!open && <p className="blessing-hint"><Sparkles size={14}/> A little surprise awaits inside</p>}
  </section>
}
