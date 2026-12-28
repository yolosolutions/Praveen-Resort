import { useEffect } from 'react'
import { onFrame } from './clock'
import { stay } from './stay'

/**
 * Tells the fixed bar what is behind it, through one attribute on <html>:
 * ink, paper and glare over the film; page-light and page-dark over ordinary sections.
 */
export function useTone(film: boolean) {
  useEffect(() => {
    const html = document.documentElement, attr = film ? 'pageTone' : 'stillTone'
    let page = 'page-light', shown = ''
    const show = (tone: string) => { if (tone !== shown) html.dataset.tone = shown = tone }
    // Watches a thin band at the height of the bar.
    const line = new IntersectionObserver((all) => all.forEach((e) => {
      if (e.isIntersecting) { page = (e.target as HTMLElement).dataset[attr]!; if (!film) show(page) }
    }), { rootMargin: '-44px 0px -95% 0px' })
    document.querySelectorAll(film ? '[data-page-tone]' : '[data-still-tone]').forEach((el) => line.observe(el))
    const off = film ? onFrame(() => {
      const s = stay
      show(s.night > 0.955 ? page
        : s.toWater > 0.28 && s.toWater < 0.88 ? 'glare'
        : (s.toArrival < 1 ? s.time < 0.44 : s.water < 0.47) ? 'ink' : 'paper')
    }) : () => {}
    return () => { off(); line.disconnect() }
  }, [film])
}
