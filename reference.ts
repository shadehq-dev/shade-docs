import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

/*
 * The two generated reference pages: the API's (from SHADE's OpenAPI document, public/openapi.json, which the site also
 * serves at /openapi.json) and the plugin SDK's (from its contract, data/sdk-contract.json). `pnpm reference` writes
 * both pages from those files; `pnpm reference --shade <checkout>` first takes the files from a SHADE checkout
 * (`pnpm openapi:export` and `shade/plugin-sdk/contract.json`). reference.test.ts fails while a page differs.
 * `pnpm reference:check` (`--check`) fails while public/openapi.json is not the document SHADE exports today, or
 * data/sdk-contract.json is not SHADE's contract, read from the SHADE checkout next to this one (`../shade`, or the one
 * `--shade` names); without one it says so and passes.
 */

export const API_SOURCE = 'public/openapi.json'
export const SDK_SOURCE = 'data/sdk-contract.json'
export const API_PAGE = 'content/4.developers/6.api-reference.md'
export const SDK_PAGE = 'content/4.developers/3.plugins/7.sdk-reference.md'

interface Parameter { name: string, in: string, required?: boolean, schema?: Schema }
interface Schema { type?: string | string[], enum?: unknown[], default?: unknown, minimum?: number, maximum?: number, maxLength?: number, format?: string }
interface Operation { summary?: string, tags?: string[], parameters?: Parameter[], requestBody?: { required?: boolean }, security?: Record<string, unknown>[] }
interface OpenApi { info: { title: string, description?: string }, tags?: { name: string, description?: string }[], paths: Record<string, Record<string, Operation>> }

const cell = (text: string) => text.replaceAll('|', '\\|').replaceAll('\n', ' ')

function schemaText(schema: Schema = {}): string {
  const parts: string[] = []
  if (schema.enum) parts.push(schema.enum.map(value => `\`${String(value)}\``).join(', '))
  else if (schema.type) parts.push([schema.type].flat().join(' or '))
  if (schema.format) parts.push(schema.format)
  if (schema.minimum !== undefined && schema.maximum !== undefined && schema.maximum < 1e9) parts.push(`${schema.minimum}–${schema.maximum}`)
  if (schema.maxLength !== undefined) parts.push(`at most ${schema.maxLength} characters`)
  if (schema.default !== undefined) parts.push(`default ${JSON.stringify(schema.default)}`)
  return parts.join(', ')
}

export function apiReference(document: OpenApi): string {
  const out = [
    '# API reference',
    '',
    'Every route of SHADE\'s versioned API, generated from its OpenAPI document. The document itself is',
    '[`/openapi.json`](/openapi.json) on this site: load it into any OpenAPI tool to try the routes or generate a client.',
    'It describes core\'s routes; an instance serves its own at `/api/v1/openapi.json`, with the routes of the plugins',
    'it has switched on. How tokens, errors and versions work is on the [API](6.api.md) page.',
    ''
  ]
  const operations = Object.entries(document.paths).flatMap(([path, methods]) =>
    Object.entries(methods).map(([method, operation]) => ({ path, method: method.toUpperCase(), operation })))
  for (const tag of document.tags ?? []) {
    const own = operations.filter(entry => entry.operation.tags?.includes(tag.name))
    if (!own.length) continue
    out.push(`## ${tag.name}`, '')
    if (tag.description) out.push(tag.description, '')
    out.push('| Method | Path | What |', '| --- | --- | --- |')
    for (const { path, method, operation } of own) out.push(`| ${method} | \`${path}\` | ${cell(operation.summary ?? '')} |`)
    out.push('')
    for (const { path, method, operation } of own) {
      const parameters = operation.parameters ?? []
      if (!parameters.length && !operation.requestBody) continue
      out.push(`### ${method} ${path.replaceAll('{', '\\{').replaceAll('}', '\\}')}`, '')
      if (parameters.length) {
        out.push('| Parameter | In | Required | Value |', '| --- | --- | --- | --- |')
        for (const parameter of parameters) {
          out.push(`| \`${parameter.name}\` | ${parameter.in} | ${parameter.required ? 'yes' : 'no'} | ${cell(schemaText(parameter.schema))} |`)
        }
        out.push('')
      }
      if (operation.requestBody) out.push(`A JSON body${operation.requestBody.required ? ' is required' : ' may be sent'}: its schema is in the OpenAPI document.`, '')
    }
  }
  return `${out.join('\n').trimEnd()}\n`
}

interface ContractEntry { since: string, kind?: string, deprecated?: { in: string, use: string }, removed?: string }
interface Contract { entries: Record<string, Record<string, ContractEntry>> }

export function sdkReference(contract: Contract): string {
  const out = [
    '# SDK reference',
    '',
    'Every name the plugin SDK promises plugin authors, generated from its contract: the entry points of',
    '`@shadestack/plugin-sdk`, the manifest\'s parts and what the admin host gives a plugin\'s screens. A name listed',
    'here keeps working within its major version; one that is deprecated names what to use instead and keeps working',
    'for at least one more minor version. How the SDK is versioned is in [Plugin SDK and tooling](1.sdk-and-tooling.md).',
    ''
  ]
  for (const [entry, names] of Object.entries(contract.entries)) {
    const live = Object.entries(names).filter(([, value]) => !value.removed).sort(([a], [b]) => a.localeCompare(b))
    out.push(`## ${entry.startsWith('@') ? `\`${entry}\`` : entry[0]!.toUpperCase() + entry.slice(1)}`, '')
    out.push(`${live.length} names.`, '')
    out.push('| Name | Kind | Since | Note |', '| --- | --- | --- | --- |')
    for (const [name, value] of live) {
      const note = value.deprecated ? `Deprecated in ${value.deprecated.in}: use ${value.deprecated.use}` : ''
      out.push(`| \`${name}\` | ${value.kind ?? ''} | ${value.since} | ${cell(note)} |`)
    }
    out.push('')
  }
  return `${out.join('\n').trimEnd()}\n`
}

const read = <T>(file: string) => JSON.parse(readFileSync(file, 'utf8')) as T

/** The OpenAPI document a SHADE checkout exports today: what its `pnpm openapi:export` prints. */
export function shadeOpenApi(shade: string): string {
  return execFileSync(process.execPath, ['src/console/openapi.ts'], { cwd: join(shade, 'apps/api'), encoding: 'utf8' })
}

/** Why `file` is not the OpenAPI document a SHADE checkout exports today, or null when it is. */
export function staleOpenApi(shade: string, file = API_SOURCE): string | null {
  if (readFileSync(file, 'utf8') === shadeOpenApi(shade)) return null
  return `${file} is not the OpenAPI document SHADE exports today: run \`pnpm reference --shade ${shade}\` and commit it with the API reference.`
}

/** SHADE's plugin SDK contract, with LF line endings as every file here. */
export const shadeContract = (shade: string): string => readFileSync(join(shade, 'shade/plugin-sdk/contract.json'), 'utf8').replace(/\r\n?/g, '\n')

/** Why `file` is not a SHADE checkout's plugin SDK contract, or null when it is (byte for byte, LF). */
export function staleContract(shade: string, file = SDK_SOURCE): string | null {
  if (readFileSync(file, 'utf8') === shadeContract(shade)) return null
  return `${file} is not SHADE's plugin SDK contract (shade/plugin-sdk/contract.json): run \`pnpm reference --shade ${shade}\` and commit it with the SDK reference.`
}

export function main(argv: readonly string[]): void {
  const at = argv.indexOf('--shade')
  if (argv.includes('--check')) {
    const shade = at === -1 ? '../shade' : argv[at + 1] ?? ''
    if (!existsSync(join(shade, 'apps/api'))) {
      console.info(`${API_SOURCE} and ${SDK_SOURCE} not checked: no SHADE checkout at ${shade}.`)
      return
    }
    const stale = [staleOpenApi(shade), staleContract(shade)].filter(problem => problem !== null)
    if (stale.length) {
      stale.forEach(problem => console.error(problem))
      process.exitCode = 1
    } else {
      console.info(`${API_SOURCE} is the OpenAPI document SHADE exports today, and ${SDK_SOURCE} its plugin SDK contract.`)
    }
    return
  }
  if (at !== -1) {
    const shade = resolve(argv[at + 1] ?? '')
    writeFileSync(API_SOURCE, shadeOpenApi(shade))
    // LF, as every file here: SHADE keeps its copy byte for byte.
    writeFileSync(SDK_SOURCE, readFileSync(join(shade, 'shade/plugin-sdk/contract.json'), 'utf8').replace(/\r\n?/g, '\n'))
  }
  writeFileSync(API_PAGE, apiReference(read<OpenApi>(API_SOURCE)))
  writeFileSync(SDK_PAGE, sdkReference(read<Contract>(SDK_SOURCE)))
  console.info(`Wrote ${API_PAGE} and ${SDK_PAGE}.`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2))
