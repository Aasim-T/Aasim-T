import { chromium } from 'playwright-core'
import { writeFileSync } from 'node:fs'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try {
  const page=await browser.newPage()
  page.on('console',m=>console.log(m.text().slice(0,500)))
  page.on('pageerror',console.error)
  await page.goto(new URL('../docs/index.html?poster',import.meta.url).href)
  await page.waitForSelector('canvas[data-ready]',{timeout:15000})
  const data=await page.locator('canvas').evaluate(c=>c.toDataURL())
  writeFileSync('docs/knot.png',Buffer.from(data.split(',')[1],'base64'))
  await import('./hero.mjs')
} finally { await browser.close() }
