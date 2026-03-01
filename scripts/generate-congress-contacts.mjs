import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SOURCE_URL =
  'https://unitedstates.github.io/congress-legislators/legislators-current.json'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')
const outputPath = path.join(projectRoot, 'src', 'data', 'congress-contacts.json')
const today = new Date().toISOString().slice(0, 10)

const formatName = (name = {}) => {
  if (name.official_full) {
    return name.official_full
  }

  return [name.first, name.middle, name.last, name.suffix]
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const pickCurrentTerm = (terms = []) => {
  const active = [...terms]
    .reverse()
    .find((term) => term.start <= today && term.end >= today)

  return active ?? terms[terms.length - 1] ?? null
}

const normalizeMember = (member) => {
  const term = pickCurrentTerm(member.terms)
  if (!term || !['rep', 'sen'].includes(term.type) || !term.phone) {
    return null
  }

  return {
    bioguideId: member.id?.bioguide ?? null,
    fullName: formatName(member.name),
    firstName: member.name?.first ?? null,
    lastName: member.name?.last ?? null,
    chamber: term.type === 'sen' ? 'senate' : 'house',
    role: term.type,
    state: term.state ?? null,
    district: term.type === 'rep' ? term.district ?? null : null,
    party: term.party ?? null,
    stateRank: term.state_rank ?? null,
    phone: term.phone,
    office: term.office ?? null,
    address: term.address ?? null,
    website: term.url ?? null,
    contactForm: term.contact_form ?? null,
    termStart: term.start ?? null,
    termEnd: term.end ?? null,
  }
}

const sortMembers = (a, b) => {
  if (a.state !== b.state) {
    return a.state.localeCompare(b.state)
  }

  if (a.chamber !== b.chamber) {
    return a.chamber.localeCompare(b.chamber)
  }

  if (a.chamber === 'house' && a.district !== b.district) {
    return a.district - b.district
  }

  return a.lastName.localeCompare(b.lastName)
}

const response = await fetch(SOURCE_URL)
if (!response.ok) {
  throw new Error(
    `Failed to fetch source data: ${response.status} ${response.statusText}`,
  )
}

const sourceData = await response.json()
const members = sourceData.map(normalizeMember).filter(Boolean).sort(sortMembers)

const byState = members.reduce((acc, member) => {
  if (!acc[member.state]) {
    acc[member.state] = []
  }

  acc[member.state].push(member)
  return acc
}, {})

const output = {
  meta: {
    source: SOURCE_URL,
    generatedAt: new Date().toISOString(),
    generatedForDate: today,
    totalMembers: members.length,
    senateMembers: members.filter((member) => member.chamber === 'senate').length,
    houseMembers: members.filter((member) => member.chamber === 'house').length,
  },
  members,
  byState,
}

await mkdir(path.dirname(outputPath), { recursive: true })
await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`, 'utf8')

console.log(`Wrote ${members.length} members to ${outputPath}`)
