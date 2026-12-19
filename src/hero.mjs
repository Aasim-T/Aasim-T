import { readFileSync, writeFileSync } from 'node:fs'

// Each line runs for four seconds, including typing, holding and erasing.
// SVG images on GitHub can animate with CSS, independently of JavaScript.
const lines = [
  'I build full-stack apps.',
  'I explore explainable AI.',
  'I prototype privacy tools.',
  'I draw with Three.js.'
]
const colors = ['#78ffe1','#7fd7ff','#c4b1ff','#78ffe1']
const artwork = lines.map((line,i)=>{
  const width = line.length*20
  const delay = i*4-1.5
  return `<clipPath id="reveal${i}">
    <rect class="mask" width="${width}" height="52" style="--delay:${delay}s;--length:${line.length}"/>
  </clipPath>
  <g fill="${colors[i]}" style="--delay:${delay}s;--length:${line.length};--width:${width}px">
    <text y="37" font-size="33" font-family="monospace" textLength="${width}" lengthAdjust="spacingAndGlyphs" clip-path="url(#reveal${i})">${line}</text>
    <path class="caret" d="M4 11H9V42H4Z"/>
  </g>`
}).join('\n')
const data = 'data:image/png;base64,'+readFileSync('docs/knot.png').toString('base64')
writeFileSync('hero.svg',readFileSync('src/hero.svg','utf8').replace('POSTER',data).replace('<!-- TYPE -->',artwork))
