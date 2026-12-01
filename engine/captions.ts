/**
 * The words under a reel on each platform, built from its spec's `copy`: every caption starts with
 * the opening; links are the reel's `article` with utm_source=<platform>&utm_medium=video&
 * utm_campaign=<reel name>. film.ts writes them into the shelf file; recaption.ts rewrites them on a
 * reel already on the shelf when only the words under it change.
 */
import type { Brand, ReelSpec } from './types'

export type Captions = Record<'instagram' | 'tiktok' | 'facebook' | 'linkedin' | 'x' | 'youtube_title' | 'youtube_description', string>

export function captionsFor(brand: Brand, reel: ReelSpec, name: string): Captions {
  const copy = reel.copy
  const tagged = (url: string, source: string): string => {
    const link = new URL(url)
    link.searchParams.set('utm_source', source)
    link.searchParams.set('utm_medium', 'video')
    link.searchParams.set('utm_campaign', name)
    return link.toString()
  }
  const tagCounts = { instagram: 5, tiktok: 4, linkedin: 3, youtube: 3, ...brand.hashtags }
  const hashtags = (most: number): string =>
    copy.tags
      .slice(0, most)
      .map((tag) => `#${tag.replace(/^#/, '')}`)
      .join(' ')
  return {
    instagram: `${copy.opening} ${copy.more}\n\n${copy.ask}\n\n${brand.address}\n\n${hashtags(tagCounts.instagram)}`.trim(),
    tiktok: `${copy.opening} ${copy.more} ${copy.ask} ${brand.address} ${hashtags(tagCounts.tiktok)}`.trim(),
    facebook: `${copy.opening} ${copy.more}\n\n${copy.ask}\n\n${tagged(reel.article, 'facebook')}`,
    linkedin: `${copy.opening} ${copy.linkedin}\n\n${tagged(reel.article, 'linkedin')}\n\n${hashtags(tagCounts.linkedin)}`.trim(),
    x: `${copy.opening} ${copy.x}`,
    youtube_title: copy.youtubeTitle ?? copy.opening,
    youtube_description: `${copy.opening} ${copy.more}\n\n${copy.ask}\n\n${tagged(reel.article, 'youtube')}\n\n${hashtags(tagCounts.youtube)}`.trim(),
  }
}

/** What the posting desk depends on. A reel that breaks these is not filmed or recaptioned. */
export function captionProblems(reel: ReelSpec, captions: Captions): string[] {
  const copy = reel.copy
  const problems: string[] = []
  if (copy.opening.length > 100) problems.push(`the opening is ${copy.opening.length} characters; 100 at most`)
  if (captions.x.length > 280) problems.push(`the X post is ${captions.x.length} characters; 280 at most`)
  if (/https?:|#/.test(captions.x)) problems.push('the X post has a link or a hashtag')
  if (captions.youtube_title.length > 100) problems.push(`the YouTube title is ${captions.youtube_title.length} characters; 100 at most`)
  if (!captions.youtube_title.startsWith(copy.opening.slice(0, 48))) problems.push('the YouTube title does not start with the opening')
  return problems
}
