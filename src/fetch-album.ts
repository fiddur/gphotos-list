import { fetchImageUrls, type ImageInfo } from 'google-photos-album-image-url-fetch'

export interface AlbumMeta {
  title: string
  description: string
}

export interface AlbumResult {
  images: ImageInfo[]
  meta: AlbumMeta
}

const followRedirect = async (url: string): Promise<string> => {
  const response = await fetch(url, { redirect: 'follow' })
  return response.url
}

const extractMeta = (html: string): AlbumMeta => {
  const titleMatch = html.match(/<title>([^<]*)<\/title>/)
  const rawTitle = titleMatch?.[1] ?? 'Unknown Album'
  const title = rawTitle.replace(/ - Google Photos$/, '')

  const descMatch = html.match(/<meta\s+(?:property="og:description"|name="description")\s+content="([^"]*)"/)
  const description = descMatch?.[1] ?? ''

  return { description, title }
}

export const fetchAlbum = async (shareUrl: string): Promise<AlbumResult> => {
  const resolvedUrl = await followRedirect(shareUrl)
  const htmlResponse = await fetch(resolvedUrl)
  const html = await htmlResponse.text()
  const meta = extractMeta(html)

  const images = await fetchImageUrls(resolvedUrl)
  if (!images)
    throw new Error('Failed to parse album data — the album may be empty or the URL may be invalid')

  return { images, meta }
}

export const fullResUrl = (img: ImageInfo): string => `${img.url}=w${img.width}-h${img.height}`

export const sortByRecentlyAdded = (images: ImageInfo[]): ImageInfo[] =>
  [...images].sort((a, b) => b.albumAddDate - a.albumAddDate)
