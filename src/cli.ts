#!/usr/bin/env node

import { parseArgs } from 'node:util'

import { fetchAlbum, sortByRecentlyAdded } from './fetch-album.js'
import { format, type OutputFormat } from './format.js'

const usage = `Usage: gphotos-list <album-url> [options]

List photo URLs from a shared Google Photos album, sorted by recently added.

Options:
  --json          Output as JSON
  --urls          Output only URLs (one per line)
  --limit <n>     Limit to n most recent photos
  --oldest-first  Sort oldest first instead of newest first
  --help          Show this help`

const run = async () => {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      help: { short: 'h', type: 'boolean' },
      json: { type: 'boolean' },
      limit: { short: 'n', type: 'string' },
      'oldest-first': { type: 'boolean' },
      urls: { type: 'boolean' },
    },
    strict: true,
  })

  if (values.help) {
    console.log(usage)
    process.exit(0)
  }

  if (positionals.length === 0) {
    console.error(usage)
    process.exit(1)
  }

  const url = positionals[0]
  const outputFormat: OutputFormat =
    values.json ? 'json'
    : values.urls ? 'urls'
    : 'table'
  const limit = values.limit ? parseInt(values.limit, 10) : undefined

  const { images, meta } = await fetchAlbum(url)
  const sorted = values['oldest-first'] ? sortByRecentlyAdded(images).reverse() : sortByRecentlyAdded(images)
  const limited = limit ? sorted.slice(0, limit) : sorted

  console.log(format(limited, meta, outputFormat))
}

run().catch((err: unknown) => {
  console.error('Error:', err instanceof Error ? err.message : err)
  process.exit(1)
})
