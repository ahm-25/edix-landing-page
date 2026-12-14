<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

// Soft follower cursor that lags behind the pointer and grows over interactive elements.
const dot = ref<HTMLElement | null>(null)
const enabled = ref(false)
let cleanup: (() => void) | undefined

onMounted(() => {
  if (!window.matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)').matches) return
  enabled.value = true

  requestAnimationFrame(() => {
    const el = dot.value
    if (!el) return
    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 })
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
    let visible = false
    let hovering = false

    const move = (e: PointerEvent) => {
      xTo(e.clientX); yTo(e.clientY)
      if (!visible) { visible = true; gsap.to(el, { scale: 1, duration: 0.4 }) }
      const interactive = !!(e.target as HTMLElement)?.closest?.('a, button, [data-cursor]')
      if (interactive !== hovering) {
        hovering = interactive
        gsap.to(el, { scale: interactive ? 2.6 : 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
      }
    }
    const leave = () => { visible = false; gsap.to(el, { scale: 0, duration: 0.3 }) }

    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    cleanup = () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      gsap.killTweensOf(el)
    }
  })
})

onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div
    v-if="enabled"
    ref="dot"
    class="fixed top-0 left-0 z-[70] w-4 h-4 rounded-full bg-primary-blue/30 border border-primary-blue/40 backdrop-blur-[2px] pointer-events-none"
    aria-hidden="true"
  ></div>
</template>
