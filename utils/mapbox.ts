type MapboxGl = typeof import('mapbox-gl').default

let mapboxPromise: Promise<MapboxGl> | null = null

/**
 * Loads mapbox-gl (about 1.8 MB) on demand, so pages only pay for it when a
 * map is about to be shown instead of on every page load.
 */
export function loadMapbox(accessToken: string): Promise<MapboxGl> {
  mapboxPromise ||= import('mapbox-gl').then((module) => {
    const mapboxgl = module.default
    mapboxgl.accessToken = accessToken
    return mapboxgl
  })
  return mapboxPromise
}

/** Calls `callback` once when `el` comes within `rootMargin` of the viewport. Returns a cancel function. */
export function whenNearViewport(el: Element, callback: () => void, rootMargin = '600px'): () => void {
  if (!('IntersectionObserver' in window)) {
    callback()
    return () => {}
  }
  const observer = new IntersectionObserver((entries) => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect()
      callback()
    }
  }, { rootMargin })
  observer.observe(el)
  return () => observer.disconnect()
}
