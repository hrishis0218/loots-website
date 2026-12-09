/**
 * Gallery media. Place images in /public/gallery and reference them as
 * '/gallery/file.jpg'. For YouTube, set `type: 'youtube'` and `src` to the video ID.
 * Only real laboratory media should be added here.
 */

export type GalleryCategory =
  | 'Laboratory'
  | 'Group'
  | 'Samples & coatings'
  | 'Equipment'
  | 'Microscopy'
  | 'Simulations & visualisations'
  | 'Conferences & visits'
  | 'Videos'

export type GalleryItem = {
  type: 'image' | 'video' | 'youtube'
  src: string
  caption: string
  category: GalleryCategory
  alt?: string
}

export const galleryItems: GalleryItem[] = []
