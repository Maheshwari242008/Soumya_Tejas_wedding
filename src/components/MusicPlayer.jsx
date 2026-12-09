import { useEffect, useRef, useState } from 'react'
import { Music2, Pause, Play, VolumeX } from 'lucide-react'

export default function MusicPlayer({ src, enabled }) {
  const audio=useRef(null); const [playing,setPlaying]=useState(false); const [error,setError]=useState(false)
  useEffect(()=>{const a=audio.current; if(!a)return; a.loop=true; a.volume=.45; const fail=()=>{setError(true);setPlaying(false)}; a.addEventListener('error',fail); return()=>a.removeEventListener('error',fail)},[])
  const toggle=async()=>{const a=audio.current;if(!a||error)return;if(playing){a.pause();setPlaying(false)}else{try{await a.play();setPlaying(true);setError(false)}catch{setError(true);setPlaying(false)}}}
  if(!enabled)return null
  return <><audio ref={audio} src={src} preload="none" loop/><button className={`music-player ${playing?'playing':''}`} onClick={toggle} aria-label={playing?'Pause wedding music':'Play wedding music'} title={error?'Add public/music/wedding.mp3 to enable music':playing?'Pause music':'Play music'}><span className="music-disc">{error?<VolumeX size={19}/>:playing?<Pause size={18}/>:<Play size={18}/>}</span><span className="music-copy"><strong>{error?'Music unavailable':playing?'Now playing':'Play our music'}</strong><small>{error?'Add your MP3 file':playing?'A little melody for you':'Tap to set the mood'}</small></span><Music2 className="music-note" size={17}/></button></>
}
