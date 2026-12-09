import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Heart, Menu, Sparkles, X } from 'lucide-react'
import { wedding } from './config/wedding.js'
import WeddingBook from './components/WeddingBook.jsx'
import ScratchReveal from './components/ScratchReveal.jsx'
import HiddenBlessing from './components/HiddenBlessing.jsx'
import WeddingCountdown from './components/WeddingCountdown.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'

export default function App(){
  const [opened,setOpened]=useState(false); const [menu,setMenu]=useState(false); const [progress,setProgress]=useState(0)
  useEffect(()=>{const onScroll=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?window.scrollY/max:0)};window.addEventListener('scroll',onScroll,{passive:true});return()=>window.removeEventListener('scroll',onScroll)},[])
  const openBook=()=>{setOpened(true);window.scrollTo({top:0,behavior:'smooth'})}
  const goTo=(id)=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenu(false)}
  const navItems=[['Our invitation','invitation'],['The date','date'],['Countdown','countdown'],['Blessing','blessing']]
  return <div className="site-shell" style={{'--wine':wedding.theme.wine,'--gold':wedding.theme.gold,'--ivory':wedding.theme.ivory,'--blush':wedding.theme.blush}}>
    <div className="reading-progress"><span style={{transform:`scaleX(${progress})`}}/></div>
    <AnimatePresence>{!opened && <WeddingBook wedding={wedding} onOpen={openBook} onSkip={openBook}/>}</AnimatePresence>
    {opened && <motion.div className="invitation-app" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.7}}>
      <header className="site-header"><button className="brand-mark" onClick={()=>goTo('invitation')} aria-label="Back to invitation home">S<span>&</span>T</button><nav className={menu?'nav-open':''} aria-label="Main navigation">{navItems.map(([label,id])=><button key={id} onClick={()=>goTo(id)}>{label}</button>)}</nav><button className="menu-toggle" onClick={()=>setMenu(v=>!v)} aria-label={menu?'Close navigation':'Open navigation'}>{menu?<X/>:<Menu/>}</button><button className="header-date" onClick={()=>goTo('date')}>THE BIG REVEAL <ArrowUpRight size={14}/></button></header>
      <main>
        <section className="hero-section" id="invitation"><div className="hero-side-note">A CELEBRATION OF LOVE <span>—</span> INDIA</div><div className="hero-art" aria-hidden="true"><div className="arch arch-outer"/><div className="arch arch-inner"/><div className="arch-sun"/><div className="arch-flower">✿</div><div className="arch-vine vine-left">❧</div><div className="arch-vine vine-right">❧</div><div className="arch-dot dot-one"/><div className="arch-dot dot-two"/></div>
          <motion.div className="hero-copy" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.2}}><div className="section-eyebrow"><span/> WITH THE BLESSINGS OF OUR FAMILIES <span/></div><p className="hero-intro">Two hearts, two families, one beautiful beginning</p><h1>{wedding.bride.name}<span className="hero-amp">&</span>{wedding.groom.name}</h1><div className="hero-parents"><div><strong>{wedding.bride.name}</strong><span>{wedding.bride.relation}</span></div><i>✦</i><div><strong>{wedding.groom.name}</strong><span>{wedding.groom.relation}</span></div></div><div className="hero-divider"><span/>❧<span/></div><p className="hero-invite">Together with our families, we invite you<br className="desktop-break"/> to celebrate our wedding.</p><button className="scroll-cue" onClick={()=>goTo('date')}><span>DISCOVER OUR STORY</span><ArrowDown size={16}/></button></motion.div>
          <div className="hero-bottom-note">A DAY TO CHERISH <span>✦</span> A LOVE TO KEEP</div>
        </section>
        <section className="family-strip"><div className="family-name"><span>THE BRIDE'S FAMILY</span><strong>Vijay & Vandana</strong><small>With love, they give their blessing</small></div><div className="family-center">❧<Heart size={19}/><span>✦</span></div><div className="family-name"><span>THE GROOM'S FAMILY</span><strong>Ambadas & Megha</strong><small>With joy, they welcome a new bond</small></div></section>
        <ScratchReveal wedding={wedding}/>
        <WeddingCountdown wedding={wedding}/>
        <HiddenBlessing wedding={wedding}/>
        <section className="closing-section"><div className="closing-ornament">✿</div><div className="section-eyebrow">UNTIL WE CELEBRATE TOGETHER</div><h2>With love & blessings,</h2><div className="closing-names">{wedding.bride.name} <i>&</i> {wedding.groom.name}</div><p>Our story is even more beautiful with you in it.</p><div className="closing-divider"><span/>✦<span/></div><button className="button button-light" onClick={()=>goTo('invitation')}>Return to the beginning <ArrowUpRight size={15}/></button><div className="closing-seal">S<span>✦</span>T</div></section>
      </main>
      <footer className="site-footer"><span>MADE WITH LOVE, FOR A LOVE THAT LASTS</span><span className="footer-heart">♥</span><span>CRAFTED BY <strong>WEBORA STUDIO</strong></span></footer>
      <MusicPlayer src={wedding.musicPath} enabled={opened}/>
      <button className="back-top" onClick={()=>goTo('invitation')} aria-label="Back to top"><ArrowDown size={17}/></button>
    </motion.div>}
  </div>
}
