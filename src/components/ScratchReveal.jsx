import { useEffect, useRef, useState } from 'react'
import { CalendarPlus, RotateCcw, Sparkles } from 'lucide-react'

export default function ScratchReveal({ wedding }) {
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const [revealed, setRevealed] = useState(false)
  const [canvasReady, setCanvasReady] = useState(false)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    const resize = () => {
      const rect = canvas.getBoundingClientRect(); const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height)
      grad.addColorStop(0, '#f4dfa1'); grad.addColorStop(.45, '#b98a3e'); grad.addColorStop(.7, '#ead08a'); grad.addColorStop(1, '#a97831')
      ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = grad; ctx.fillRect(0,0,rect.width,rect.height)
      ctx.strokeStyle = 'rgba(255,248,222,.7)'; ctx.lineWidth = 1
      for (let x=10; x<rect.width; x+=18) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,rect.height); ctx.stroke() }
      ctx.globalCompositeOperation = 'destination-out'; setCanvasReady(true)
    }
    resize(); window.addEventListener('resize', resize); return () => window.removeEventListener('resize', resize)
  }, [])
  const scratch = (e) => {
    if (revealed || !drawing.current) return
    const canvas = canvasRef.current; const ctx = canvas.getContext('2d'); const rect = canvas.getBoundingClientRect()
    const point = e.touches ? e.touches[0] : e
    ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(point.clientX-rect.left, point.clientY-rect.top, 21, 0, Math.PI*2); ctx.fill()
    const pixels = ctx.getImageData(0,0,canvas.width,canvas.height).data; let clear=0
    for (let i=3;i<pixels.length;i+=4) if (pixels[i] < 20) clear++
    if (clear/(pixels.length/4) > .42) setRevealed(true)
  }
  const reveal = () => setRevealed(true)
  const addCalendar = () => {
    if (!wedding.wedding.dateTime) return
    const start = new Date(wedding.wedding.dateTime)
    if (Number.isNaN(start.getTime())) return
    const end = new Date(start.getTime()+2*60*60*1000)
    const fmt = d => d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')
    const details = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nDTSTART:${fmt(start)}\nDTEND:${fmt(end)}\nSUMMARY:Wedding of ${wedding.bride.name} & ${wedding.groom.name}\nLOCATION:${wedding.wedding.venueName || 'Wedding venue'} ${wedding.wedding.venueAddress || ''}\nDESCRIPTION:With the blessings of our families.\nEND:VEVENT\nEND:VCALENDAR`
    const url=URL.createObjectURL(new Blob([details],{type:'text/calendar;charset=utf-8'})); const a=document.createElement('a'); a.href=url; a.download='soumya-tejas-wedding.ics'; a.click(); URL.revokeObjectURL(url)
  }
  const hasDate = Boolean(wedding.wedding.displayDate || wedding.wedding.dateTime)
  return <section className="section reveal-section" id="date">
    <div className="section-eyebrow">THE MOMENT WE'VE BEEN WAITING FOR</div><h2>A special day <em>awaits...</em></h2><p className="section-lede">A little golden secret, kept just for you.</p>
    <div className="scratch-card">
      <div className="scratch-card-top"><span>✦</span><span>THE WEDDING DETAILS</span><span>✦</span></div>
      <div className="scratch-inner">
        <div className="date-underlay"><div className="mini-flower">✿</div><p className="underlay-label">SAVE THIS BEAUTIFUL DAY</p>
          {hasDate ? <><h3>{wedding.wedding.displayDate || new Date(wedding.wedding.dateTime).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</h3><p>{wedding.wedding.ceremonyTime || 'Ceremony time to be announced'}</p><div className="venue-line">{wedding.wedding.venueName || 'Venue to be announced'}</div>{wedding.wedding.venueAddress && <small>{wedding.wedding.venueAddress}</small>}</> : <><h3>Our special day</h3><p>Details will be shared soon</p><div className="venue-line">A celebration of love & family</div></>}
        </div>
        {!revealed && <div className="scratch-overlay"><canvas ref={canvasRef} onPointerDown={e=>{drawing.current=true;e.currentTarget.setPointerCapture(e.pointerId);scratch(e)}} onPointerMove={scratch} onPointerUp={()=>drawing.current=false} onPointerCancel={()=>drawing.current=false} aria-label="Scratch the gold foil to reveal wedding details" />
          <div className="scratch-prompt" aria-hidden="true"><Sparkles size={21}/><strong>Scratch to reveal</strong><span>our wedding details</span><small>Use your finger or mouse</small></div>
        </div>}
      </div>
      <div className="scratch-bottom"><span>MADE WITH LOVE</span><span>❧</span><span>FOREVER STARTS HERE</span></div>
    </div>
    <div className="scratch-actions">{!revealed ? <button className="button button-gold" onClick={reveal}>Reveal details <Sparkles size={16}/></button> : <><p className="revealed-note">✦ A day made more beautiful with you in it ✦</p><button className="button button-outline" onClick={addCalendar} disabled={!wedding.wedding.dateTime}><CalendarPlus size={16}/> Add to calendar</button><button className="icon-text-button" onClick={()=>{setRevealed(false);setCanvasReady(false);}}><RotateCcw size={14}/> Scratch again</button></>}</div>
  </section>
}
