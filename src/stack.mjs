import { readFileSync, writeFileSync } from 'node:fs'

const devicon = new URL('../node_modules/devicon/', import.meta.url)
const license = readFileSync(new URL('LICENSE', devicon), 'utf8').trim()
const version = JSON.parse(readFileSync(new URL('package.json', devicon))).version

// Each row has six marks. Size accounts for whitespace in the original SVG.
const tools = [
  ['react', 'React', 62], ['nextjs', 'Next.js', 58],
  ['typescript', 'TypeScript', 52], ['javascript', 'JavaScript', 52],
  ['tailwindcss', 'Tailwind CSS', 63], ['threejs', 'Three.js', 74],
  ['nodejs', 'Node.js', 60], ['express', 'Express', 56],
  ['fastapi', 'FastAPI', 56], ['java', 'Java', 64],
  ['postgresql', 'PostgreSQL', 59], ['mongodb', 'MongoDB', 65],
  ['python', 'Python', 60], ['tensorflow', 'TensorFlow', 58],
  ['scikitlearn', 'scikit-learn', 76], ['solidity', 'Solidity', 60],
  ['hardhat', 'Hardhat', 65], ['git', 'Git', 56],
]

function logo(id, size) {
  // Isolate local gradient IDs by keeping each Devicon in its own image.
  const file = new URL(`icons/${id}/${id}-original.svg`, devicon)
  const svg = readFileSync(file, 'utf8')
  const bright = ['threejs', 'express', 'solidity'].includes(id)
  const data = bright ? svg.replace('<svg ', '<svg fill="#e7f3ff" ')
    : id === 'scikitlearn' ? svg.replace('#010101', '#fff') : svg
  const backing = id === 'fastapi' ? '<circle r="27" fill="#fff"/>' : ''
  return `${backing}<image x="${-size/2}" y="${-size/2}" width="${size}" height="${size}" xlink:href="data:image/svg+xml;base64,${Buffer.from(data).toString('base64')}"/>`
}

function icon([id, name, size], index, columns) {
  const row = Math.floor(index/columns)
  const col = index%columns
  const accent = ['#72fce0', '#64c9ff', '#b5a5ff'][Math.floor(index/6)]
  const delay = (col*0.32 + row*0.54 - 4.6).toFixed(2)
  return `<g transform="translate(${95 + col*154} ${70 + row*144})" style="--delay:${delay}s">
${col===columns-1?'':`<path d="M45 0h64" stroke="${accent}" opacity=".21" stroke-dasharray="2 5"/>`}
    <circle r="43" fill="url(#disc)" stroke="${accent}" stroke-opacity=".27"/>
    <circle class="pulse" r="43" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="42 93"/>
    <g class="lift">${logo(id, size)}</g>
    <text y="76">${name}</text>
  </g>`
}

function panel(columns) {
const width=36+154*columns, height=28+144*(tools.length/columns)
return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img">
<title>Technologies I use</title>
<desc>${tools.map(tool => tool[1]).join(', ')}</desc>
<!--
Devicon v${version} · https://github.com/devicons/devicon
Three.js, Express, scikit-learn and Solidity use light fills for contrast.
Logos and trademarks belong to their respective owners.

${license}
-->
<defs>
  <linearGradient id="bg" x2=".94" y2=".8">
    <stop stop-color="#0a2332"/><stop offset=".43" stop-color="#060c18"/><stop offset="1" stop-color="#131730"/>
  </linearGradient>
  <radialGradient id="disc">
    <stop stop-color="#18395a"/><stop offset="1" stop-color="#0b192c"/>
  </radialGradient>
  <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
    <circle cx="12" cy="12" r="1" fill="#95d9ff" opacity=".12"/>
  </pattern>
  <style>
    text{font:500 22px Arial,sans-serif;fill:#e5f0ff;text-anchor:middle}
    .pulse{opacity:.38}
    @media (prefers-reduced-motion:no-preference){
      .lift{animation:lift 4.6s ease-in-out var(--delay) infinite}
      .pulse{animation:orbit 4.6s ease-in-out var(--delay) infinite}
    }
    @keyframes lift{
      0%,44%,100%{transform:translateY(0)}
      22%{transform:translateY(-5px)}
    }
    @keyframes orbit{
      0%{stroke-dashoffset:0;opacity:.38}
      22%{opacity:1}
      44%,100%{stroke-dashoffset:-135;opacity:.38}
    }
  </style>
</defs>
<rect width="${width}" height="${height}" rx="18" fill="url(#bg)"/>
<rect width="${width}" height="${height}" rx="18" fill="url(#grid)"/>
${tools.map((tool,i)=>icon(tool,i,columns)).join('\n')}
</svg>
`

}
writeFileSync(new URL('../img/stack.svg', import.meta.url), panel(6))
writeFileSync(new URL('../img/stack-mobile.svg', import.meta.url), panel(3))
