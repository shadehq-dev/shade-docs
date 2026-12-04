import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, describe, expect, it } from 'vitest'
import { API_PAGE, API_SOURCE, apiReference, SDK_PAGE, SDK_SOURCE, sdkReference, staleContract, staleOpenApi } from '../reference'

const scratch = mkdtempSync(join(tmpdir(), 'docs-reference-'))
afterAll(() => rmSync(scratch, { recursive: true, force: true }))

const read = (file: string) => readFileSync(file, 'utf8')

describe('the generated reference pages', () => {
  it('the API reference is the OpenAPI document as it is (pnpm reference writes it)', () => {
    expect(read(API_PAGE)).toBe(apiReference(JSON.parse(read(API_SOURCE))))
  })

  it('the SDK reference is the contract as it is (pnpm reference writes it)', () => {
    expect(read(SDK_PAGE)).toBe(sdkReference(JSON.parse(read(SDK_SOURCE))))
  })

  // The SHADE checkout next to this one (the SHADE workspace's `shade/`); without one, pnpm reference:check says so.
  it.skipIf(!existsSync('../shade/apps/api'))('public/openapi.json is the document SHADE exports today (pnpm reference:check)', () => {
    expect(staleOpenApi('../shade')).toBeNull()
  }, 30_000)

  it.skipIf(!existsSync('../shade/apps/api'))('data/sdk-contract.json is SHADE\'s plugin SDK contract (pnpm reference:check)', () => {
    expect(staleContract('../shade')).toBeNull()
  }, 30_000)

  it('names the command that refreshes a stale SDK contract', () => {
    const shade = join(scratch, 'contract-shade')
    mkdirSync(join(shade, 'shade/module-sdk'), { recursive: true })
    // SHADE's copy may have CRLF line endings on Windows; the docs' copy is LF.
    writeFileSync(join(shade, 'shade/module-sdk/contract.json'), '{\r\n  "entries": {}\r\n}\r\n')
    const file = join(scratch, 'sdk-contract.json')
    writeFileSync(file, '{\n  "entries": {}\n}\n')
    expect(staleContract(shade, file)).toBeNull()
    writeFileSync(file, '{\n  "entries": { "server": {} }\n}\n')
    expect(staleContract(shade, file)).toBe(`${file} is not SHADE's plugin SDK contract (shade/module-sdk/contract.json): run \`pnpm reference --shade ${shade}\` and commit it with the SDK reference.`)
  })

  it('names the command that refreshes a stale OpenAPI document', () => {
    const shade = join(scratch, 'shade')
    mkdirSync(join(shade, 'apps/api/src/console'), { recursive: true })
    writeFileSync(join(shade, 'apps/api/src/console/openapi.ts'), 'process.stdout.write(\'{ "openapi": "3.1.0" }\\n\')\n')
    const file = join(scratch, 'openapi.json')
    writeFileSync(file, '{ "openapi": "3.1.0" }\n')
    expect(staleOpenApi(shade, file)).toBeNull()
    writeFileSync(file, '{ "openapi": "3.0.0" }\n')
    expect(staleOpenApi(shade, file)).toBe(`${file} is not the OpenAPI document SHADE exports today: run \`pnpm reference --shade ${shade}\` and commit it with the API reference.`)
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
