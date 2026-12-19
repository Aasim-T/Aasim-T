import { summarize } from './activity.mjs'

const number = n => n.toLocaleString('en-US')
const text = (x,y,size,content,color='#eef6ff',weight=400,anchor='start') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}">${content}</text>`

export function stats({days,repos}, mobile=false) {
  const {total,active} = summarize(days)
  const mint='#72fce0', blue='#71bcff', violet='#b8a7ff', muted='#b4c6df'
  const metrics = [[total,'Contributions',mint],[active,'Active days',blue],[repos,'Public repos',violet]]
  const recent=days.slice(-30)
  const high=Math.max(1,...recent.map(d=>d.count))
  const bars=recent.map(({count,date},i)=>{
    const height= count ? Math.max(5,Math.round(count/high*48)) : 3
    return `<rect x="${32+i*17.7}" y="${289-height}" rx="2" width="12" height="${height}" fill="${count ? 'url(#bar)' : '#415474'}" class="bar" style="animation-delay:${i*28}ms"><title>${date} · ${count}</title></rect>`
  }).join('\n')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${mobile?590:1200}" height="${mobile?320:210}" viewBox="0 0 ${mobile?'590 320':'1200 210'}" font-family="Arial,sans-serif">
  <title>GitHub activity over 365 days through ${days.at(-1).date}. ${total} contributions, ${active} active days, ${repos} public repositories.</title>
  <defs>
    <linearGradient id="base" x2="1" y2=".7"><stop stop-color="#10233d"/><stop offset="1" stop-color="#070e1d"/></linearGradient>
    <linearGradient id="bar" x2="0" y2="1"><stop stop-color="#79ffe1"/><stop offset="1" stop-color="#257ee9"/></linearGradient>
    <style>@media(prefers-reduced-motion:no-preference){
      .bar{transform-origin:center bottom;transform-box:fill-box;animation:grow .6s ease-out backwards}
      @keyframes grow{from{transform:scaleY(.05)}}
    }</style>
  </defs>
  <rect x="1" y="1" width="${mobile?588:1198}" height="${mobile?318:208}" rx="23" fill="url(#base)" stroke="#253958" stroke-width="2"/>
  <path d="M32 45h8l6-15 8 27 6-12h10" stroke="${mint}" fill="none" stroke-linejoin="round" stroke-width="4"/>
  ${text(84,55,31,'GitHub activity','#f4f9ff',700)}
  ${text(557,53,20,'365 DAYS',mint,700,'end')}
  <path d="M32 78H558 ${mobile?"M32 197H558":"M600 32V178"}" stroke="#334864"/>
  ${metrics.map(([n,label,color],i)=>text([32,230,407][i],139,53,number(n),color,700)+text([32,230,407][i],175,24,label,muted)).join('')}
  <g transform="translate(${mobile?'0 0':'610 -177'})">
  ${text(32,230,22,'Last 30 days',muted)}
  ${text(555,230,22,number(recent.reduce((sum,d)=>sum+d.count,0))+' contributions',mint,400,'end')}
  <g transform="${mobile?'translate(0 0)':'translate(0 -175) scale(1 1.82)'}">
  ${bars}
  </g></g></svg>\n`
}
