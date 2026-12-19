import { mkdirSync, writeFileSync } from 'node:fs'
import { readActivity, summarize } from './activity.mjs'
import { stats } from './stats.mjs'
import { skyline } from './skyline.mjs'

const activity = await readActivity(process.env.GH_TOKEN)
const output = {
  'calendar.json': JSON.stringify(activity.days)+'\n',
  'stats.svg': stats(activity),
  'stats-mobile.svg': stats(activity,true),
  'skyline.svg': skyline(activity.days)
}
mkdirSync('generated',{recursive:true})
for (const [file, content] of Object.entries(output))
  writeFileSync('generated/'+file,content)
const {total,active}=summarize(activity.days)
console.log({ through:activity.days.at(-1).date, total, active, best, current, repos:activity.repos })
