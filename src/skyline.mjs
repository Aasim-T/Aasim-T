const colors = [
  // Roof, sunlit face and shaded face, from inactive to peak activity.
  ['#19314c', '#13263c', '#0e1a30'],
  ['#997bff', '#7352dc', '#422584'],
  ['#729bff', '#3d66ee', '#203b9a'],
  ['#45cbff', '#098de8', '#154497'],
  ['#34e7e5', '#04aebd', '#086588'],
  ['#94ffe2', '#13d8b2', '#087e95']
]

const dateLabel = date => new Date(date).toLocaleDateString('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
})

// A calendar week runs towards the viewer. The latest week is in the foreground.
const dx = 19, dy = 1.5, rowX = -11, rowY = 14
const x = (week, row) => 139 + dx * week + rowX * row
const y = (week, row) => 248 + dy * week + rowY * row

/** Render a chronological series of daily GitHub counts as a standalone image. */
export function skyline(days) {
  if (!days.length) throw new Error('Cannot draw a contribution graph without dates')
  const first = days[0].date
  const last = days.at(-1).date
  const offset = new Date(first).getUTCDay()
  const weeks = Math.ceil((offset + days.length) / 7)
  const peak = days.reduce((best, day) => day.count >= best.count ? day : best)
  const range = dateLabel(first) + ' – ' + dateLabel(last)
  const summary = peak.count ? `Peak of ${peak.count} on ${dateLabel(peak.date)}` : 'No contributions'
  const bars = [], labels = []
  let top = Infinity

  // Paint distant weeks first. Each roof is slightly inset for a visible gutter.
  for (let w = 0; w < weeks; w++) {
    for (let r = 0; r < 7; r++) {
      const day = days[7 * w + r - offset]
      if (!day) continue
      const { date, count } = day
      const strength = Math.sqrt(count / (peak.count || 1))
      const level = Math.ceil(strength * (colors.length - 1))
      const height = 3 + Math.round(155 * strength)
      const [roof, light, shadow] = colors[level]
      top = Math.min(top, y(w, r) - height)
      const shine = count ? `<use xlink:href="#roof" class="glint" style="animation-delay:${w * 82 - 6000}ms"/>` : ''
      bars.push(`<g transform="translate(${x(w, r)} ${y(w, r) - height})">
<title>${date} · ${count}</title>
<path fill="${shadow}" d="M17 1.35l-10 13v${height}l10 -13Z"/>
<path fill="${level ? `url(#wall${level})` : light}" d="M-10 13l17 1.35v${height}l-17 -1.35Z"/>
<use xlink:href="#roof" fill="${roof}"/>${shine}</g>`)
      if (date.endsWith('-01')) {
        const month = new Date(date).toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })
        labels.push(`<text x="${x(w, 7) + 3}" y="${y(w, 7) + 35}" text-anchor="middle">${month}</text>`)
      }
    }
  }
  for (const [i, name] of ['Mon', 'Wed', 'Fri'].entries()) {
    const row = i * 2 + 1
    labels.push(`<text x="${x(0, row) - 60}" y="${y(0, row) + 12}">${name}</text>`)
  }
  const legend = colors.map(([color], i) =>
    `<rect x="${176 + i * 30}" y="429" width="22" height="22" rx="5" fill="${color}"/>`
  ).join('')

  // Keep the tallest tower clear of the heading without wasting space in quiet years.
  const shift = 125 - top
  const height = 490 + shift
  const walls = colors.map(([, light, shadow], i) =>
    `<linearGradient id="wall${i}" x2="0" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${shadow}"/></linearGradient>`
  ).join('\n')
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="${height}" viewBox="0 0 1200 ${height}" role="img">
<title>Contribution skyline · ${range}</title>
<desc>Each block represents one day. Taller blocks mean more contributions. ${summary}.</desc>
<defs>
${walls}
<radialGradient id="sky" cx=".57" cy=".55" r=".6"><stop stop-color="#10365a"/><stop offset="1" stop-color="#060c18"/></radialGradient>
<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#84bcff" opacity=".09"/><circle r="1.5" fill="#91eaff" opacity=".23"/></pattern>
<path id="roof" d="M0 0l17 1.35 -10 13 -17 -1.35Z"/>
<style>
text{font-family:monospace;font-size:21px;fill:#b9cfe7}
.title{font:700 36px Arial,sans-serif;letter-spacing:-1px;fill:#f4f8ff}
.mint{fill:#72fce0}
.glint{fill:white;opacity:0}
@media(prefers-reduced-motion:no-preference){
  .glint{animation:sweep 8s linear infinite}
  @keyframes sweep{0%,10%,100%{opacity:0}5%{opacity:.65}}
}
</style>
</defs>
<rect width="1200" height="${height}" rx="22" fill="url(#sky)"/>
<rect width="1200" height="${height}" rx="22" fill="url(#grid)"/>
<text class="title" x="46" y="60">Contribution skyline</text>
<text x="46" y="96">${range}</text>
<rect x="902" y="28" width="252" height="56" rx="16" fill="#72fce0"/>
<text x="932" y="64" style="font:700 25px Arial,sans-serif;fill:#081426">Explore in 3D</text>
<path d="M1100 66l20-20m-19 0h19v19" stroke="#081426" stroke-width="3" fill="none"/>
<text class="mint" x="430" y="59">${summary}</text>
<g transform="translate(0 ${shift})">
${bars.join('\n')}
${labels.join('\n')}
<text x="158" y="448" text-anchor="end">Less</text>${legend}<text x="366" y="448">More</text>
</g>
</svg>\n`
}
