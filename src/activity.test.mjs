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
test('streak counts consecutive active dates and allows an unfinished day',()=>{
  const run = counts=>summarize(counts.map(count=>({count})))
  assert.deepEqual(run([4,1,2,0,5,1,0]),{active:5,total:13,best:3,end:2,current:2,last:5})
  assert.equal(run([4,0,0]).current,0)
  assert.equal(run([0,2,4]).current,2)
  assert.equal(run([1,0,1]).end,2)
})
test('empty and full leap-year calendars render without invalid geometry',()=>{
  for(const n of [0,1]){
    const a=fixture(input.map(d=>({...d,contributionCount:n})))
    assert.equal(a.days[59].date,'2024-02-29')
    assert.equal(summarize(a.days).best,n*365)
    for(const image of [skyline(a.days),stats(a),stats(a,true)]){
      assert.doesNotMatch(image,/NaN|Infinity|undefined|Invalid Date/)
      assert.match(image,/^<svg[\s\S]*<\/svg>\s*$/)
    }
  }
})
