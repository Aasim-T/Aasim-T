import { summarize } from './activity.mjs'

const fmt = date => new Date(date).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})
const number = n => n.toLocaleString('en-US')
const text = (x,y,size,content,color='#eef6ff',weight=400,anchor='start') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}">${content}</text>`

export function stats({days,repos}, mobile=false) {
  const {total,active,current,best,end,last} = summarize(days)
  const mint='#72fce0', blue='#71bcff', violet='#b8a7ff', muted='#b4c6df'
  const range=(n,i)=>n===0?'No streak':n===1?fmt(days[i].date):fmt(days[i+1-n].date)+' – '+fmt(days[i].date)
  const metrics = [[total,'Contributions',mint],[active,'Active days',blue],[repos,'Public repos',violet]]
  const recent=days.slice(-30)
  const high=Math.max(1,...recent.map(d=>d.count))
  const bars=recent.map(({count,date},i)=>{
    const height= count ? Math.max(5,Math.round(count/high*48)) : 3
    return `<rect x="${32+i*17.7}" y="${289-height}" rx="2" width="12" height="${height}" fill="${count ? 'url(#bar)' : '#415474'}" class="bar" style="animation-delay:${i*28}ms"><title>${date} · ${count}</title></rect>`
  }).join('\n')
  const dots=days.slice(-14).map(({count,date},i)=>`<g transform="translate(${44+38.5*i} 273)">
    <circle r="14" fill="${count ? 'url(#on)' : '#1a2843'}" stroke="${i===13 ? mint : 'none'}" stroke-width="3"/>
    ${count ? '<path d="M-6 0l4 4 8-9" fill="none" stroke="#0c1a34" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' : ''}
    <title>${date} · ${count}</title></g>`).join('\n')
  const streak=(n,i,x,label,color) =>
    text(x,111,24,label,muted)+text(x,166,52,n+' day'+(n===1?'':'s'),color,700)+text(x,199,21,range(n,i),muted)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${mobile?590:1200}" height="${mobile?660:320}" viewBox="0 0 ${mobile?'590 660':'1200 320'}" font-family="Arial,sans-serif">
  <title>GitHub activity over 365 days through ${days.at(-1).date}. ${total} contributions, ${active} active days, ${repos} public repositories. Current streak ${current} days, best streak ${best} days.</title>
  <defs>
    <linearGradient id="base" x2="1" y2=".7"><stop stop-color="#10233d"/><stop offset="1" stop-color="#070e1d"/></linearGradient>
    <linearGradient id="bar" x2="0" y2="1"><stop stop-color="#79ffe1"/><stop offset="1" stop-color="#257ee9"/></linearGradient>
    <linearGradient id="on" x2="1" y2="1"><stop stop-color="#9edbff"/><stop offset="1" stop-color="#a695ff"/></linearGradient>
    <linearGradient id="fire" x2=".2" y2="1"><stop stop-color="#fff3bc"/><stop offset=".55" stop-color="#ffab72"/><stop offset="1" stop-color="#ff667d"/></linearGradient>
    <rect id="panel" x="1" y="1" width="588" height="318" rx="23" fill="url(#base)" stroke="#253958" stroke-width="2"/>
    <style>@media(prefers-reduced-motion:no-preference){
      .bar{transform-origin:center bottom;transform-box:fill-box;animation:grow .6s ease-out backwards}
      @keyframes grow{from{transform:scaleY(.05)}}
      #flame{transform-origin:49px 62px;animation:burn 2s ease-in-out infinite alternate}
      @keyframes burn{to{transform:scale(.94,1.09) skewX(3deg)}}
    }</style>
  </defs>
  <g><use href="#panel"/>
  <path d="M32 45h8l6-15 8 27 6-12h10" stroke="${mint}" fill="none" stroke-linejoin="round" stroke-width="4"/>
  ${text(84,55,31,'GitHub activity','#f4f9ff',700)}
  ${text(557,53,20,'365 DAYS',mint,700,'end')}
  <path d="M32 78H558 M32 197H558" stroke="#334864"/>
  ${metrics.map(([n,label,color],i)=>text([32,230,407][i],139,53,number(n),color,700)+text([32,230,407][i],175,24,label,muted)).join('')}
  ${text(32,230,20,'Last 30 days',muted)}
  ${bars}
  </g>
  <g transform="translate(${mobile?'0 340':'610 0'})">
  <use href="#panel"/>
  <path id="flame" fill="url(#fire)" d="M47 22C51 36 30 39 35 55C39 67 59 67 64 55Q69 43 59 35Q60 43 54 44Q59 34 47 22M49 46Q60 57 50 61Q40 59 49 46" fill-rule="evenodd"/>
  ${text(82,55,31,'Streaks','#f4f9ff',700)}
  ${text(557,53,20,'365 DAYS',violet,700,'end')}
  <path d="M32 78H558 M32 215H558 M295 99V194" stroke="#334864"/>
  ${streak(current,last,32,'Current',mint)}${streak(best,end,327,'Longest',violet)}
  ${text(32,244,20,'Last 14 days',muted)}
  ${dots}
  </g></svg>\n`
}
