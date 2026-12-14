<script setup lang="ts">
import { siteConfig } from '~/data/config'
import { ExternalLink } from '@lucide/vue'
import { ref } from 'vue'

const root = ref<HTMLElement | null>(null)

useGsap(root, () => {
  const q = gsap.utils.selector(root.value)
  const cards = q('.project-card')

  // Cards rise in batches as they enter the viewport
  gsap.set(cards, { autoAlpha: 0, y: 100, scale: 0.94, transition: 'none' })
  ScrollTrigger.batch(cards, {
    start: 'top 85%',
    once: true,
    onEnter: batch => gsap.to(batch, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 1.2,
      ease: 'power4.out',
      stagger: 0.15,
      clearProps: 'transform,opacity,visibility,transition'
    })
  })

  // Image parallax inside each card
  cards.forEach(card => {
    const img = card.querySelector('.project-parallax')
    if (!img) return
    gsap.fromTo(img, { yPercent: -8 }, {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true }
    })
  })
})

const projects = siteConfig.projects

const formatDomain = (url?: string) => {
  if (!url) return ''
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}
</script>

<template>
  <section id="projects" ref="root" class="py-24 bg-background-alt">
    <div class="container mx-auto px-4 md:px-8">
      <SectionHeading
        eyebrow="أعمال مختارة"
        title="من أعمالنا"
        subtitle="مجموعة من المشاريع التي نفخر بتنفيذها لعملائنا."
      />

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        <div
          v-for="project in projects"
          :key="project.id"
          v-tilt="4"
          :class="['h-full', project.featured ? 'md:col-span-2' : '']"
        >
        <NuxtLink
          :to="project.link || '#'"
          :target="project.link ? '_blank' : undefined"
          :class="[
            'project-card bg-white rounded-[2rem] p-6 md:p-8 border border-gray-100/90 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:border-primary-blue/25 hover:shadow-[0_24px_48px_rgba(23,105,255,0.09)] transition-all duration-500 hover:-translate-y-1.5 group flex flex-col h-full relative z-10 overflow-hidden',
            project.featured ? 'lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center' : ''
          ]"
        >
          <div class="tilt-spotlight absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none"></div>
          <div class="absolute inset-0 bg-gradient-to-br from-primary-light/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none"></div>

          <!-- Project Image with subtle browser chrome -->
          <div :class="[
            'w-full rounded-2xl overflow-hidden border border-gray-200/70 relative group-hover:border-primary-blue/30 transition-all duration-500 shadow-sm group-hover:shadow-glow bg-gray-50 flex flex-col',
            project.featured ? 'lg:col-span-7 h-72 sm:h-80 lg:h-[360px] mb-6 lg:mb-0' : 'h-64 sm:h-72 mb-7'
          ]">
            <!-- Browser Bar -->
            <div class="h-8 bg-white/95 border-b border-gray-100 px-3.5 flex items-center justify-between shrink-0 z-20 relative">
              <div class="flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full bg-gray-200 group-hover:bg-red-400/80 transition-colors"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-gray-200 group-hover:bg-yellow-400/80 transition-colors"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-gray-200 group-hover:bg-green-400/80 transition-colors"></span>
              </div>
              <span v-if="project.link" dir="ltr" class="text-[10px] font-mono text-gray-400 bg-gray-50 px-2.5 py-0.5 rounded-md border border-gray-100">
                {{ formatDomain(project.link) }}
              </span>
            </div>

            <div class="relative flex-1 overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-t from-primary-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
              <div v-if="project.image" class="project-parallax absolute inset-x-0 -top-[10%] h-[120%]">
                <img
                   :src="project.image"
                   :alt="project.name"
                   class="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                   loading="lazy"
                />
              </div>
              <div v-else class="w-full h-full flex flex-col items-center justify-center text-gray-400 gap-3">
                 <svg class="w-8 h-8 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                 <span class="text-sm font-medium">صورة المشروع</span>
              </div>
            </div>
          </div>

          <div :class="['flex-1 flex flex-col h-full', project.featured ? 'lg:col-span-5 lg:py-4' : '']">
            <div class="flex items-center justify-between gap-3 mb-4">
              <div class="inline-flex items-center px-3 py-1.5 rounded-lg bg-primary-light/70 text-primary-blue text-xs font-bold tracking-wide group-hover:bg-primary-blue group-hover:text-white transition-colors duration-300">
                {{ project.category }}
              </div>
              <span v-if="project.featured" class="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200/70 px-2.5 py-1 rounded-full">
                مشروع مميز
              </span>
            </div>

            <h4 class="text-2xl lg:text-[1.65rem] font-black text-primary-navy mb-3 group-hover:text-primary-blue transition-colors duration-300">
              {{ project.name }}
            </h4>
            <p class="text-gray-500 text-base font-medium leading-relaxed mb-6 flex-1">{{ project.description }}</p>

            <div v-if="project.technologies?.length" class="flex flex-wrap gap-2 mb-6">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="text-[11px] font-bold text-gray-500 bg-gray-50/80 px-3 py-1 rounded-md border border-gray-200/70 group-hover:border-primary-blue/25 group-hover:text-primary-blue transition-colors duration-300"
              >
                {{ tech }}
              </span>
            </div>

            <div class="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-sm font-bold text-primary-navy group-hover:text-primary-blue transition-colors">
              <span>زيارة المشروع</span>
              <div class="w-9 h-9 rounded-full bg-primary-light/70 flex items-center justify-center group-hover:bg-primary-blue group-hover:text-white transition-all duration-300">
                <ExternalLink class="w-4 h-4" />
              </div>
            </div>
          </div>
        </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
