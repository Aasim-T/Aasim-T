import { test } from 'node:test'
import assert from 'node:assert/strict'
import { summarize, normalizeCalendar } from './activity.mjs'
import { stats } from './stats.mjs'
import { skyline } from './skyline.mjs'

const input = Array.from({length:365},(_,i)=>({
  date: new Date(Date.UTC(2024,0,1+i)).toISOString().slice(0,10), contributionCount:0
}))
const fixture = days=>normalizeCalendar({
  repositories:{totalCount:17},
  contributionsCollection:{contributionCalendar:{weeks:[{contributionDays:days}]}}
},input.at(-1).date)
test('incomplete, negative and duplicate data fail instead of resetting activity',()=>{
  assert.throws(()=>fixture(input.slice(1)),/Missing/)
  assert.throws(()=>fixture([...input,input[0]]),/Invalid/)
  assert.throws(()=>fixture([{...input[0],contributionCount:-1},...input.slice(1)]),/Invalid/)
})
test('activity counts all contributions and counts an active date only once',()=>{
  assert.deepEqual(summarize([4,1,2,0,5,1,0].map(count=>({count}))),{active:5,total:13})
})
test('empty and full leap-year calendars render without invalid geometry',()=>{
  for(const n of [0,1]){
    const a=fixture(input.map(d=>({...d,contributionCount:n})))
    assert.equal(a.days[59].date,'2024-02-29')
    assert.equal(summarize(a.days).active,n*365)
    for(const image of [skyline(a.days),stats(a),stats(a,true)]){
      assert.doesNotMatch(image,/NaN|Infinity|undefined|Invalid Date/)
      assert.match(image,/^<svg[\s\S]*<\/svg>\s*$/)
    }
  }
})
