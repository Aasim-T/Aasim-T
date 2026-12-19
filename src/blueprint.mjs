import { writeFileSync } from 'node:fs'
import { TubeGeometry, Vector3 } from 'three'
import { TrefoilKnot } from 'three/addons/curves/CurveExtras.js'

// Match the portfolio mesh, sampled sparsely enough to read at profile width.
const rings = 108, sides = 18
const tube = new TubeGeometry(new TrefoilKnot(1), rings, .69, sides, true)
tube.rotateZ(Math.PI)
tube.center()
const point = i => new Vector3().fromBufferAttribute(tube.attributes.position, i)
const faces = []
for (let i=0; i<rings; i++) {
  for (let j=0; j<sides; j++) {
    const k = i*(sides+1)+j
    const quad = [k,k+sides+1,k+sides+2,k+1].map(point)
    const [a,b,c] = quad
    if (b.clone().sub(a).cross(c.clone().sub(a)).z >= 0) continue
    const depth = quad.reduce((sum,p)=>sum+p.z,0)/4
    const path = quad.map(p=>[p.x*40,-p.y*40].map(v=>v.toFixed(1)).join(',')).join(' ')
    faces.push({depth,path})
  }
}
const mesh = faces.sort((a,b)=>a.depth-b.depth).map(({depth,path})=>
  '<path stroke="'+(depth>0?'#e6f4ff':'#92bada')+'" d="M'+path+'Z"/>').join('\n')

function banner(mobile) {
  const width = mobile ? 800 : 1200
  const cx = width - (mobile ? 152 : 225)
  const name = mobile ? '<tspan x="48" y="132">Mohammed</tspan><tspan x="48" y="198">Aasim T.A.</tspan>' : 'Mohammed Aasim T.A.'
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="340" viewBox="0 0 ${width} 340" role="img">
<title>Mohammed Aasim T.A. | LICET, Chennai</title>
<defs>
<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#284867"/></pattern>
<path id="cross" d="M-9 0H9M0-9V9" stroke="#a8c8e2" stroke-width="1.5"/>
</defs>
<rect width="100%" height="100%" fill="#0c233d"/>
<rect width="100%" height="100%" fill="url(#grid)"/>
<g transform="translate(${cx} 170) scale(${mobile?.8:1})">
<g fill="none" stroke="#638bae"><circle r="155" stroke-dasharray="4 6"/><path d="M-190 0H190M0-170V170" stroke-dasharray="16 5 3 5"/></g>
<g fill="#102c49" stroke-width="1.35" stroke-linejoin="round">
${mesh}
</g></g>
<use href="#cross" x="32" y="32"/><use href="#cross" x="32" y="308"/>
<use href="#cross" x="${width-32}" y="32"/><use href="#cross" x="${width-32}" y="308"/>
<text x="62" y="174" font-family="Arial, sans-serif" font-size="64" font-weight="bold" letter-spacing="-2" fill="#f1f7ff">${name}</text>
<text x="${mobile?50:65}" y="${mobile?252:225}" font-family="monospace" font-size="${mobile?29:24}" letter-spacing="2" fill="#b5d4ed">LICET  /  CHENNAI, INDIA</text>
</svg>\n`
}
for (const mobile of [false,true])
  writeFileSync(mobile?'img/blueprint-mobile.svg':'img/blueprint.svg',banner(mobile))
