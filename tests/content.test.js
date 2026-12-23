import { test } from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.webp')) {
      return { format: 'module', source: `export default ${JSON.stringify(url)}`, shortCircuit: true }
    }
    if (url.endsWith('/src/site.js')) {
      const loaded = nextLoad(url, context)
      return { ...loaded, source: String(loaded.source).replaceAll('import.meta.env', '({})') }
    }
    return nextLoad(url, context)
  }
})

const { businessLines, services, technology, applications, processSteps, metrics } = await import('../src/content.js')

const bilingual = value => Array.isArray(value) && value.length === 2 && value.every(s => typeof s === 'string' && s.trim().length > 0)

test('Business lines cover monitoring, inspection and de-icing with matching services', () => {
  assert.deepEqual(businessLines.map(line => line.id), ['monitoring', 'inspection', 'deicing'])
  for (const line of businessLines) {
    assert.ok(bilingual(line.label), `label of ${line.id}`)
    assert.ok(bilingual(line.summary), `summary of ${line.id}`)
    assert.ok(services.some(s => s.line === line.id), `services in ${line.id}`)
  }
  const ids = businessLines.map(line => line.id)
  for (const service of services) assert.ok(ids.includes(service.line), `line of ${service.id}`)
})

test('Six core service items expose bilingual content and unique ids', () => {
  assert.equal(services.length, 6)
  assert.equal(new Set(services.map(s => s.id)).size, services.length)
  const expected = [
    ['soundprint', 'monitoring'],
    ['emission', 'monitoring'],
    ['exterior', 'inspection'],
    ['interior', 'inspection'],
    ['backscatter', 'inspection'],
    ['deicing', 'deicing']
  ]
  assert.deepEqual(services.map(s => [s.id, s.line]), expected)
  for (const s of services) {
    for (const field of ['title', 'text', 'result', 'alt']) assert.ok(bilingual(s[field]), `${s.id}.${field}`)
    assert.ok(typeof s.image === 'string' && s.image.includes('.webp'), `${s.id}.image`)
  }
})

test('Technology probes, scenario links and metrics stay consistent with services', () => {
  assert.equal(technology.length, 3)
  for (const t of technology) {
    for (const field of ['part', 'title', 'text']) assert.ok(bilingual(t[field]), `technology.${field}`)
  }
  for (const scenario of applications) {
    assert.ok(Number.isInteger(scenario.service) && scenario.service >= 0 && scenario.service < services.length)
  }
  assert.equal(metrics[0].value, services.length)
  assert.equal(processSteps.length, 3)
})
