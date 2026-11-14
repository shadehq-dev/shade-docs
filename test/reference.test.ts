import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { API_PAGE, API_SOURCE, apiReference, SDK_PAGE, SDK_SOURCE, sdkReference } from '../reference'

const read = (file: string) => readFileSync(file, 'utf8')

describe('the generated reference pages', () => {
  it('the API reference is the OpenAPI document as it is (pnpm reference writes it)', () => {
    expect(read(API_PAGE)).toBe(apiReference(JSON.parse(read(API_SOURCE))))
  })

  it('the SDK reference is the contract as it is (pnpm reference writes it)', () => {
    expect(read(SDK_PAGE)).toBe(sdkReference(JSON.parse(read(SDK_SOURCE))))
  })

  it('lists every route with its method, and every parameter of one', () => {
    const page = apiReference({
      info: { title: 'SHADE API' },
      tags: [{ name: 'Content', description: 'Read published content.' }],
      paths: { '/api/v1/content/collections/{slug}': { get: { summary: 'Published entries', tags: ['Content'], parameters: [
        { name: 'slug', in: 'path', required: true, schema: { type: 'string' } },
        { name: 'perPage', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 20 } }
      ] } } }
    })
    expect(page).toContain('| GET | `/api/v1/content/collections/{slug}` | Published entries |')
    expect(page).toContain('### GET /api/v1/content/collections/\\{slug\\}')
    expect(page).toContain('| `perPage` | query | no | integer, 1–100, default 20 |')
  })

  it('leaves removed names out and says what replaces a deprecated one', () => {
    const page = sdkReference({ entries: { manifest: {
      schedules: { since: '0.1.0' },
      jobs: { since: '0.1.0', removed: '0.2.0' },
      oldHook: { since: '0.1.0', kind: 'value', deprecated: { in: '0.2.0', use: 'newHook' } }
    } } })
    expect(page).toContain('## Manifest')
    expect(page).toContain('| `schedules` |  | 0.1.0 |  |')
    expect(page).not.toContain('`jobs`')
    expect(page).toContain('Deprecated in 0.2.0: use newHook')
  })
})
