import { describe, expect, it } from 'vitest'

import type { AlbumMeta } from './fetch-album.js'
import { format } from './format.js'

const meta: AlbumMeta = { description: 'Mar 4, 2025 – Feb 16, 2026', title: 'Test Album' }

const images = [
  {
    albumAddDate: 1771277072025,
    height: 3582,
    imageUpdateDate: 1771238288753,
    uid: 'AF1QipPmiPv037qo',
    url: 'https://lh3.googleusercontent.com/pw/abc123',
    width: 1080,
  },
  {
    albumAddDate: 1770983809248,
    height: 2404,
    imageUpdateDate: 1770983781611,
    uid: 'AF1QipOe7VorZVDe',
    url: 'https://lh3.googleusercontent.com/pw/def456',
    width: 1080,
  },
]

describe('format', () => {
  it('formats as table with title, count, and full-res URLs', () => {
    const output = format(images, meta, 'table')
    expect(output).toContain('Test Album  (2 photos)')
    expect(output).toContain('Mar 4, 2025')
    expect(output).toContain('#1')
    expect(output).toContain('#2')
    expect(output).toContain('1080x3582')
    expect(output).toContain('=w1080-h3582')
    expect(output).toContain('2026-02-16 21:24')
  })

  it('formats as JSON with ISO dates and full-res URLs', () => {
    const output = format(images, meta, 'json')
    const parsed = JSON.parse(output)
    expect(parsed.title).toBe('Test Album')
    expect(parsed.images).toHaveLength(2)
    expect(parsed.images[0].url).toContain('=w1080-h3582')
    expect(parsed.images[0].added).toBe('2026-02-16T21:24:32.025Z')
    expect(parsed.images[0].uid).toBe('AF1QipPmiPv037qo')
  })

  it('formats as plain URLs', () => {
    const output = format(images, meta, 'urls')
    const lines = output.split('\n')
    expect(lines).toHaveLength(2)
    expect(lines[0]).toBe('https://lh3.googleusercontent.com/pw/abc123=w1080-h3582')
    expect(lines[1]).toBe('https://lh3.googleusercontent.com/pw/def456=w1080-h2404')
  })
})
