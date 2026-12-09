import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

function getRemaining(target, now) { const diff=target-now; if(diff<=0)return null; return {Days:Math.floor(diff/86400000),Hours:Math.floor(diff%86400000/3600000),Minutes:Math.floor(diff%3600000/60000),Seconds:Math.floor(diff%60000/1000)} }
export default function WeddingCountdown({ wedding }) {
  const [now,setNow]=useState(Date.now())
  useEffect(()=>{const id=setInterval(()=>setNow(Date.now()),1000);return ()=>clearInterval(id)},[])
  const raw=wedding.wedding.dateTime ? new Date(wedding.wedding.dateTime).getTime() : NaN
  const valid=Number.isFinite(raw); const remaining=valid?getRemaining(raw,now):null
  return <section className="countdown-section" id="countdown"><div className="countdown-flower flower-left">✿</div><div className="countdown-flower flower-right">✿</div>
    <div className="section-eyebrow">EVERY SECOND BRINGS US CLOSER</div><h2>Counting down to <em>forever</em></h2><div className="countdown-rule"><span/>✦<span/></div>
    {!valid ? <div className="countdown-placeholder"><div className="placeholder-star">✧</div><h3>Our special day</h3><p>The countdown will begin as soon as our date is announced.</p><span>WITH LOVE, SOUMYA & TEJAS</span></div> : remaining ? <div className="countdown-grid">{Object.entries(remaining).map(([label,value],i)=><motion.div className="countdown-unit" key={label} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*.07}}><strong key={value}>{String(value).padStart(2,'0')}</strong><span>{label}</span></motion.div>)}</div> : <div className="countdown-placeholder today"><div className="placeholder-star">✦</div><h3>{now-raw<86400000?'Today is the day!':'A beautiful memory forever'}</h3><p>{now-raw<86400000?'The day we begin our forever has arrived.':wedding.wedding.postWeddingMessage}</p></div>}
    <p className="countdown-signoff">A promise, a celebration, a lifetime together.</p>
  </section>
}
