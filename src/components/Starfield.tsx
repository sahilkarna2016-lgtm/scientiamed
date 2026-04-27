import { useEffect } from 'react'

export function Starfield() {
  useEffect(() => {
    const canvas = document.getElementById('starfield') as HTMLCanvasElement
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let W: number, H: number
    let stars: Array<{x:number;y:number;r:number;o:number;twinkle:number}> = []
    let constellations: Array<[number,number][]> = []
    let raf: number

    const resize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    const makeStars = () => {
      stars = Array.from({length:300}, () => ({
        x: Math.random()*W, y: Math.random()*H,
        r: Math.random()*1.5+0.3,
        o: Math.random()*0.6+0.2,
        s: Math.random()*0.5+0.1,
        d: Math.random()*Math.PI*2,
        twinkle: Math.random()*0.01+0.005
      }))
      constellations = Array.from({length:3}, () =>
        Array.from({length:5}, (): [number,number] => [Math.random()*W, Math.random()*H])
      )
    }
    resize(); makeStars()
    window.addEventListener('resize', () => { resize(); makeStars() })

    const draw = (t: number) => {
      ctx.clearRect(0,0,W,H)
      const scroll = window.scrollY * 0.2
      ctx.strokeStyle = 'rgba(0,212,255,0.06)'
      ctx.lineWidth = 0.5
      constellations.forEach(pts => {
        ctx.beginPath()
        pts.forEach((p,i) => i===0 ? ctx.moveTo(p[0],p[1]-scroll%H) : ctx.lineTo(p[0],p[1]-scroll%H))
        ctx.stroke()
      })
      stars.forEach(s => {
        s.o += Math.sin(t*s.twinkle)*0.008
        s.o = Math.max(0.1, Math.min(0.9, s.o))
        ctx.beginPath()
        ctx.arc(s.x, (s.y - scroll*0.3 + H) % H, s.r, 0, Math.PI*2)
        ctx.fillStyle = `rgba(200,220,255,${s.o})`
        ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf) }
  }, [])
  return null
}
