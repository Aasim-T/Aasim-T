import { writeFileSync } from 'node:fs'

const buttons = [
  ['3d','View in 3D','#72fce0','<path d="M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10"/>'],
  ['linkedin','LinkedIn','#69c6ff','<rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" stroke="none"/><path stroke="#081426" stroke-width="2.6" d="M7 10v8m0-12v.4M11.5 10v8m0-4a3.2 3.2 0 1 1 6.4 0v4"/>'],
  ['email','Email','#c7aaff','<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>'],
  ['leetcode','LeetCode','#ffc478','<path d="M15 2 5 12a4 4 0 0 0 0 6l3 3q3 3 7-1l2-2m-8-10q4-4 8 0l2 2M11 14h11"/>']
]
for(const [id,title,color,shape] of buttons){
  const primary=id==='3d'
  const ink=primary?'#081426':color
  writeFileSync('img/'+id+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="224" height="62" viewBox="0 0 224 62">
<title>${title}</title>
<rect x="1" y="1" width="222" height="60" rx="16" fill="${primary?color:'#0b1628'}" stroke="${primary?color:'#29405b'}" stroke-width="2"/>
<g transform="translate(${id==='email'?52:25} 16) scale(1.25)" color="${ink}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${shape}</g>
<text x="${id==='email'?93:67}" y="40" font-family="Arial,sans-serif" font-size="26" font-weight="bold" fill="${primary?ink:'#ecf6ff'}">${title}</text>
</svg>\n`)
}

// The illustrations reference host routing, an audio waveform, and an age proof.
const tile = (x,y,i)=>`<g transform="translate(${x} ${y})">
  <path d="M-37 0v9l37 18 37-18V0" fill="#0f827d"/><path d="M-37 0v9l37 18v-9Z" fill="#085568"/>
  <path d="M0-18 37 0 0 18-37 0Z" fill="#0c4755" stroke="#72fce0" stroke-width="1.7"/>
  <path class="lit" style="animation-delay:-${i}s" d="M0-11 23 0 0 11-23 0Z" fill="#72fce0"/>
</g>`
const router = `<g transform="translate(725 94)">
<path d="M-176 0H-90L0-46 90 0 0 46-90 0H130" stroke="#459b9e" stroke-width="2" fill="none"/>
<path class="packet" d="M-176 0H-90L0-46 90 0 0 46-90 0" stroke="#acfff2" stroke-width="3" fill="none" stroke-dasharray="20 120"/>
${tile(0,-46,0)}${tile(-90,0,1)}${tile(90,0,2)}${tile(0,46,3)}
<circle r="7" fill="#72fce0"/></g>`
const wave = Array.from({length:59},(_,i)=>{
  const height= (5+60*Math.sin(Math.PI*i/58)**2*(.5+.5*Math.sin(i*.31)))*(.35+.65*Math.abs(Math.sin(i*12.456)))
  return `<path class="wave" d="M${536+i*5.7} ${94-height}v${2*height}" style="animation-delay:-${(i*.13).toFixed(2)}s" stroke="${i%4===0?'#9beaff':'#54acff'}"/>`
}).join('')
const proof = `<g transform="translate(720 92)">
<g transform="rotate(-12)"><ellipse rx="155" ry="35" stroke="#795dbc" fill="none"/><ellipse class="packet" rx="155" ry="35" stroke="#e4d6ff" stroke-width="3" stroke-dasharray="8 318" fill="none"/></g>
<path d="M-62-30 0-64 62-30V32L0 65-62 32Z" fill="#4c399d" stroke="#c0a5ff" stroke-width="2"/>
<path d="M-62-30 0-64 62-30 0 2Z" fill="#a387fc"/><path d="M0 2 62-30V32L0 65Z" fill="#7556d4"/>
<circle r="34" fill="#181c44" stroke="#dac8ff" stroke-width="2"/>
<path class="check" d="M-16 0-4 12 18-12" stroke="#dcccff" stroke-width="6" stroke-linecap="round" fill="none" stroke-linejoin="round"/>
</g>`
const projects = [
  ['XPLORE’26','Event platform','Next.js  /  Azure','#72fce0',router],
  ['Technoax','Media authenticity','FastAPI  /  React','#71c9ff','<g stroke-width="3.7" stroke-linecap="round">'+wave+'</g>'],
  ['zk-age-verify','Zero-knowledge proof','Circom  /  Solidity','#bfa5ff',proof]
]
projects.forEach(([name,area,tech,color,art],i)=>{
  writeFileSync('img/project-'+(i+1)+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="184" viewBox="0 0 960 184">
<title>${name} · ${area} · ${tech}</title>
<defs>
<radialGradient id="bg" cx=".75" cy=".5" r=".48"><stop stop-color="${color}" stop-opacity=".21"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>
<pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="1" fill="${color}" opacity=".21"/></pattern>
<style>@media(prefers-reduced-motion:no-preference){
.lit{animation:light 4s linear infinite}
@keyframes light{0%,100%{opacity:1}25%,75%{opacity:.18}}
.packet{animation:move 5s linear infinite}
@keyframes move{to{stroke-dashoffset:-280}}
ellipse.packet{animation-name:orbit}
@keyframes orbit{to{stroke-dashoffset:-652}}
.wave{transform-origin:0 94px;animation:pulse 2.4s ease-in-out infinite alternate}
@keyframes pulse{from{transform:scaleY(.44)}to{transform:scaleY(1.2)}}
.check{stroke-dasharray:60;animation:tick 5s ease-out infinite}
@keyframes tick{0%,100%{stroke-dashoffset:60}18%,90%{stroke-dashoffset:0}}
}</style>
</defs>
<rect width="960" height="184" rx="18" fill="#081325"/>
<rect width="960" height="184" rx="18" fill="url(#bg)"/>
<rect x="480" width="480" height="184" rx="18" fill="url(#grid)"/>
<text x="33" y="45" font-family="monospace" font-size="21" fill="${color}" letter-spacing="1.5">0${i+1} / ${area.toUpperCase()}</text>
<text x="31" y="106" font-family="Arial,sans-serif" font-size="55" font-weight="700" letter-spacing="-2" fill="#f5f9ff">${name}</text>
<text x="34" y="151" font-family="Arial,sans-serif" font-size="26" fill="#bdd1ed">${tech}</text>
${art}
<path d="M901 57l24-24m-22 0h22v22" fill="none" stroke="${color}" stroke-width="3"/>
</svg>\n`)
})
