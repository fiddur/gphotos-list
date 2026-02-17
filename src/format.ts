import type { ImageInfo } from 'google-photos-album-image-url-fetch'

import type { AlbumMeta } from './fetch-album.js'
import { fullResUrl } from './fetch-album.js'

export type OutputFormat = 'table' | 'json' | 'urls'

const formatDate = (epochMs: number): string => new Date(epochMs).toISOString().slice(0, 16).replace('T', ' ')

const formatTable = (images: ImageInfo[], meta: AlbumMeta): string => {
  const lines: string[] = [`${meta.title}  (${images.length} photos)`, meta.description, '']

  for (const [i, img] of images.entries()) {
    const num = String(i + 1).padStart(String(images.length).length)
    const dims = `${img.width}x${img.height}`
    const added = formatDate(img.albumAddDate)
    lines.push(`#${num}  ${dims.padEnd(11)}  added: ${added}  ${fullResUrl(img)}`)
  }

  return lines.join('\n')
}

const formatJson = (images: ImageInfo[], meta: AlbumMeta): string =>
  JSON.stringify(
    {
      images: images.map((img) => ({
        added: new Date(img.albumAddDate).toISOString(),
        height: img.height,
        uid: img.uid,
        updated: new Date(img.imageUpdateDate).toISOString(),
        url: fullResUrl(img),
        width: img.width,
      })),
      ...meta,
    },
    null,
    2,
  )

const formatUrls = (images: ImageInfo[]): string => images.map(fullResUrl).join('\n')

export const format = (images: ImageInfo[], meta: AlbumMeta, outputFormat: OutputFormat): string => {
  switch (outputFormat) {
    case 'json':
      return formatJson(images, meta)
    case 'urls':
      return formatUrls(images)
    case 'table':
      return formatTable(images, meta)
  }
}
