import { gsap } from 'gsap'
import type { Directive } from 'vue'

/**
 * Physics-flavoured interaction directives.
 *  v-magnetic="0.35"  → element is pulled toward the pointer and springs back
 *  v-tilt="8"         → element tilts in 3D toward the pointer and springs back
 * Both are no-ops on touch devices and when the user prefers reduced motion.
 */

const canAnimate = () =>
  typeof window !== 'undefined'
  && window.matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)').matches

type Cleanup = { _motionCleanup?: () => void }

// Tailwind `transition-all` would also transition `transform`, making GSAP feel laggy.
const keepTransitionsOffTransform = (el: HTMLElement) => {
  el.style.transitionProperty = 'color, background-color, border-color, box-shadow, opacity, filter'
}

const magnetic: Directive<HTMLElement & Cleanup, number | undefined> = {
  getSSRProps: () => ({}),
  mounted(el, binding) {
    if (!canAnimate()) return
    const strength = binding.value ?? 0.35
    keepTransitionsOffTransform(el)
    const spring = { duration: 0.9, ease: 'elastic.out(1, 0.35)' }
    const xTo = gsap.quickTo(el, 'x', spring)
    const yTo = gsap.quickTo(el, 'y', spring)

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * strength)
      yTo((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const leave = () => { xTo(0); yTo(0) }

    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    el._motionCleanup = () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      gsap.killTweensOf(el)
    }
  },
  unmounted(el) { el._motionCleanup?.() }
}

const tilt: Directive<HTMLElement & Cleanup, number | undefined> = {
  getSSRProps: () => ({}),
  mounted(el, binding) {
    if (!canAnimate()) return
    const max = binding.value ?? 8
    keepTransitionsOffTransform(el)
    gsap.set(el, { transformPerspective: 1000, transformStyle: 'preserve-3d' })
    const spring = { duration: 1, ease: 'elastic.out(1, 0.5)' }
    const rx = gsap.quickTo(el, 'rotationX', spring)
    const ry = gsap.quickTo(el, 'rotationY', spring)

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width - 0.5
      const ny = (e.clientY - r.top) / r.height - 0.5
      ry(nx * max * 2)
      rx(-ny * max * 2)
      el.style.setProperty('--mx', `${(nx + 0.5) * 100}%`)
      el.style.setProperty('--my', `${(ny + 0.5) * 100}%`)
    }
    const leave = () => { rx(0); ry(0) }

    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    el._motionCleanup = () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      gsap.killTweensOf(el)
    }
  },
  unmounted(el) { el._motionCleanup?.() }
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('magnetic', magnetic)
  nuxtApp.vueApp.directive('tilt', tilt)
})
