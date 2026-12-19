const colors = [
  ['#193755','#102b46','#0c233d'],
  ['#517596','#1b3d5c','#102944'],
  ['#7297b8','#254b6b','#143451'],
  ['#94b7d5','#305879','#193958'],
  ['#b4d1e9','#386487','#1b4163'],
  ['#edf7ff','#48769b','#214869']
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
      bars.push(`<g stroke="${count ? '#c9e4fa' : '#456785'}" stroke-width="1.1" stroke-linejoin="round" transform="translate(${x(w, r)} ${y(w, r) - height})">
<title>${date} · ${count}</title>
<path fill="${shadow}" d="M17 1.35l-10 13v${height}l10 -13Z"/>
<path fill="${light}" d="M-10 13l17 1.35v${height}l-17 -1.35Z"/>
<use xlink:href="#roof" fill="${roof}"/></g>`)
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
  // Keep the tallest tower clear of the heading without wasting space in quiet years.
  const shift = 90 - top
  const height = 490 + shift
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="${height}" viewBox="0 0 1200 ${height}" role="img">
<title>Contribution skyline · ${range}</title>
<desc>Each block represents one day. Taller blocks mean more contributions. ${summary}.</desc>
<defs>
<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#284867"/></pattern>
<path id="roof" d="M0 0l17 1.35 -10 13 -17 -1.35Z"/>
<style>text{font-family:monospace;font-size:21px;fill:#c9e4fa}</style>
</defs>
<rect width="100%" height="100%" fill="#0c233d"/>
<rect width="100%" height="100%" fill="url(#grid)"/>
<text x="40" y="51">${range}</text>
<text x="1160" y="51" text-anchor="end">${summary}</text>
<g transform="translate(0 ${shift})">
${bars.join('\n')}
${labels.join('\n')}
</g>
</svg>\n`
}
