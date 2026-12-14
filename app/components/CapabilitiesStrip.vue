<script setup lang="ts">
import { siteConfig } from '~/data/config'
import * as icons from '@lucide/vue'
import { ref } from 'vue'

const root = ref<HTMLElement | null>(null)

useGsap(root, () => {
  const q = gsap.utils.selector(root.value)
  revealOnScroll(q('.cap-title'), { y: 30 })

  // Endless marquee: the track holds two identical copies, so sliding it by 50% loops seamlessly (RTL → slide right)
  const track = q('.marquee-track')[0]
  const loop = gsap.to(track, { xPercent: 50, duration: 28, ease: 'none', repeat: -1 })

  // Scroll velocity speeds it up, reverses it when scrolling up, and skews it slightly
  const skewTo = gsap.quickTo(track, 'skewX', { duration: 0.6, ease: 'power3' })
  let settle: gsap.core.Tween | undefined
  ScrollTrigger.create({
    trigger: root.value,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate(self) {
      const v = self.getVelocity()
      const boost = gsap.utils.clamp(-5, 5, v / 250)
      settle?.kill()
      loop.timeScale(self.direction * (1 + Math.abs(boost)))
      skewTo(gsap.utils.clamp(-8, 8, -v / 300))
      settle = gsap.to(loop, { timeScale: self.direction, duration: 1.2, ease: 'power2.out', delay: 0.1, onStart: () => skewTo(0) })
    }
  })

  // Pause on hover so people can read it
  const pause = () => gsap.to(loop, { timeScale: 0, duration: 0.6, overwrite: true })
  const resume = () => gsap.to(loop, { timeScale: 1, duration: 0.6, overwrite: true })
  track.addEventListener('pointerenter', pause)
  track.addEventListener('pointerleave', resume)
  return () => {
    track.removeEventListener('pointerenter', pause)
    track.removeEventListener('pointerleave', resume)
  }
})

const resolveIcon = (iconName: string) => {
  // Map string icon names to actual Lucide components
  const name = iconName.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('')
  return (icons as any)[name] || icons.Circle
}
</script>

<template>
  <section ref="root" class="py-10 md:py-12 border-y border-gray-100 bg-white overflow-hidden">
    <div class="container mx-auto px-4 md:px-8">
      <h3 class="cap-title text-center font-bold text-sm text-gray-400 tracking-wide mb-8">من الفكرة إلى المنتج — نبني كل ما يحتاجه منتجك الرقمي</h3>
    </div>

    <div class="relative [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div class="marquee-track flex w-max will-change-transform">
        <div v-for="copy in 2" :key="copy" class="flex shrink-0" :aria-hidden="copy === 2 ? 'true' : undefined">
          <div
            v-for="cap in siteConfig.capabilities"
            :key="cap.title"
            class="cap-item flex items-center gap-3 px-8 md:px-10 text-gray-600 hover:text-primary-blue transition-colors group"
          >
            <span class="flex items-center justify-center w-10 h-10 rounded-xl bg-primary-light/60 group-hover:bg-primary-blue group-hover:text-white transition-colors">
              <component :is="resolveIcon(cap.icon)" class="w-5 h-5 text-primary-blue group-hover:text-white transition-colors" />
            </span>
            <span class="font-bold text-base md:text-lg whitespace-nowrap">{{ cap.title }}</span>
            <span class="mr-8 md:mr-10 w-1.5 h-1.5 rounded-full bg-gray-300"></span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
