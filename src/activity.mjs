const dayMs = 86400000
const iso = time => new Date(time).toISOString().slice(0,10)

// Each GitHub calendar date is already a day, so no local-time conversion.
export function normalizeCalendar(user, today) {
  const rows = user.contributionsCollection.contributionCalendar.weeks
    .flatMap(week => week.contributionDays)
  const counts = new Map()
  for (const { date, contributionCount } of rows) {
    if (counts.has(date) || !Number.isSafeInteger(contributionCount) || contributionCount < 0)
      throw Error('Invalid calendar entry for ' + date)
    counts.set(date, contributionCount)
  }
  const days = Array.from({ length:365 }, (_, i) => {
    const date = iso(Date.parse(today) - (364-i)*dayMs)
    if (!counts.has(date)) throw Error('Missing date ' + date)
    return { date, count: counts.get(date) }
  })
  const repos = user.repositories.totalCount
  if (!Number.isSafeInteger(repos) || repos < 0) throw Error('Invalid public repository count')
  return { days, repos }
}

export async function readActivity(token) {
  if (!token) throw Error('Set GH_TOKEN to query GitHub')
  const now = Date.now()
  const query = `query($from: DateTime!, $to: DateTime!) {
    user(login: "Aasim-T") {
      repositories(privacy:PUBLIC, ownerAffiliations:[OWNER]) { totalCount }
      contributionsCollection(from:$from, to:$to) {
        contributionCalendar { weeks { contributionDays { date contributionCount } } }
      }
    }
  }`
  const variables = { from: iso(now - 364*dayMs)+'T00:00:00Z', to:new Date(now).toISOString() }
  const response = await fetch('https://api.github.com/graphql',{
    method:'POST', signal:AbortSignal.timeout(30000),
    headers:{ Authorization:'Bearer '+token, 'Content-Type':'application/json','User-Agent':'Aasim-T-profile' },
    body:JSON.stringify({query,variables})
  })
  if (!response.ok) throw Error('GitHub returned HTTP '+response.status)
  const { data, errors } = await response.json()
  if (errors?.length || !data?.user) throw Error(errors?.[0]?.message ?? 'No GitHub user data')
  return normalizeCalendar(data.user,iso(now))
}

export function summarize(days) {
  return {
    total: days.reduce((sum,day)=>sum+day.count,0),
    active: days.filter(day=>day.count>0).length
  }
}
