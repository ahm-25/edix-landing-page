<script setup lang="ts">
import { siteConfig } from '~/data/config'
import { ref } from 'vue'

const root = ref<HTMLElement | null>(null)

// Brand accent + crisp SVG paths (24x24 viewBox) per technology
const techMeta: Record<string, { color: string; path: string }> = {
  'Vue': {
    color: '#42B883',
    path: 'M2 3h4l6 10.4L18 3h4L12 20.3 2 3zm4.6 0H9.8L12 6.8 14.2 3h3.2L12 12.4 6.6 3z'
  },
  'Nuxt': {
    color: '#00DC82',
    path: 'M13.3 19.5h8.2c.6 0 1-.6.7-1.1L15.6 6.8c-.3-.5-1.1-.5-1.4 0l-2.3 4.1 3.7 6.5c.3.5-.1 1.1-.7 1.1h-1.6v1zm-3.2 0H2.5c-.6 0-1-.6-.7-1.1L8.9 5.9c.3-.5 1.1-.5 1.4 0l4.1 7.2-1.6 2.8-2.9-5-4.3 7.5h4.5v1.1z'
  },
  'React': {
    color: '#06B6D4',
    path: 'M12 10.1a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zm0-3.1c4.9 0 8.8 1.6 8.8 5s-3.9 5-8.8 5-8.8-1.6-8.8-5 3.9-5 8.8-5zm0 1.4c-3.9 0-7.3 1.2-7.3 3.6s3.4 3.6 7.3 3.6 7.3-1.2 7.3-3.6-3.4-3.6-7.3-3.6z'
  },
  'Node.js': {
    color: '#5FA04E',
    path: 'M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm0 2.3 6.5 3.7v7.5L12 19.7l-6.5-3.7V8L12 4.3z'
  },
  'Laravel': {
    color: '#FF2D20',
    path: 'M3.5 6.5 8 4l4.5 2.5v5l4.5-2.5L21 11.5v5L16.5 19 12 16.5 7.5 19 3.5 16.5v-10zm2 1.2v7.6l2 1.1v-7.6l-2-1.1zm9 4.5-2 1.1v2.3l2 1.1 4-2.2v-2.3l-4 2.2z'
  },
  'TypeScript': {
    color: '#3178C6',
    path: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5zm4.5 5.8v1.6h2.2V19h1.9v-6.6h2.2v-1.6H7.5zm10.8 1.4c-.7-.3-1.5-.5-2.2-.5-1.6 0-2.7.8-2.7 2.1 0 1.2.8 1.8 2.2 2.3 1 .4 1.3.6 1.3 1.1 0 .5-.5.8-1.3.8-.8 0-1.6-.3-2.3-.7v1.7c.7.3 1.5.5 2.3.5 1.8 0 2.9-.8 2.9-2.2 0-1.2-.7-1.8-2.2-2.4-.9-.3-1.3-.6-1.3-1 0-.5.4-.8 1.2-.8.7 0 1.4.2 2.1.5v-1.4z'
  },
  'Tailwind CSS': {
    color: '#38BDF8',
    path: 'M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.6-2.1zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.6-2.1z'
  },
  'PostgreSQL': {
    color: '#336791',
    path: 'M12 3C7.6 3 4 5.9 4 9.5c0 2.5 1.7 4.7 4.2 5.7-.3 1.4-.1 3.1.8 4.1.6.7 1.5.9 2.3.4.5-.3.8-.9.7-1.6V16c.3 0 .7.1 1 .1s.7 0 1-.1v2.1c-.1.7.2 1.3.7 1.6.8.5 1.7.3 2.3-.4.9-1 1.1-2.7.8-4.1C18.3 14.2 20 12 20 9.5 20 5.9 16.4 3 12 3zm-2.5 6.5a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4zm5 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4z'
  },
  'AWS': {
    color: '#FF9900',
    path: 'M6.5 14.5c3.5 2.4 8.5 2.4 12.2.2.5-.3.9.2.5.7-3.9 3.1-9.6 3.2-13.3.3-.5-.4-.1-1.5.6-1.2zm13.4-1.1c-.4-.5-2.6-.2-3.6-.1-.3 0-.3-.2-.1-.4 1.7-1.2 4.6-.9 4.9-.5.3.4-.1 3.3-1.7 4.6-.2.2-.5.1-.4-.2.4-.9 1.3-2.9.9-3.4zM8.2 11.8l1.6-5.2h1.7l1.6 5.2h-1.4l-.3-1.1H9.9l-.3 1.1H8.2zm2-2.2h1l-.5-1.7-.5 1.7zm3.4 2.2 1.3-5.2h1.4l.9 3.5.9-3.5h1.4l-1.3 5.2h-1.4l-.8-3.1-.8 3.1h-1.6z'
  }
}

useGsap(root, () => {
  const q = gsap.utils.selector(root.value)
  revealOnScroll(q('.tech-chip'), {
    y: 30,
    scale: 0.6,
    ease: 'back.out(1.8)',
    duration: 0.7,
    stagger: { each: 0.05, from: 'center' }
  }, root.value)
})
</script>

<template>
  <section ref="root" class="py-20 bg-background-alt border-y border-gray-100">
    <div class="container mx-auto px-4 md:px-8 text-center">
      <SectionHeading
        eyebrow="الأدوات"
        title="تقنيات نبني بها"
        subtitle="نستخدم أحدث التقنيات والأدوات لبناء حلول قوية ومرنة ومستدامة."
        centered
        class="mb-12"
      />

      <div class="flex flex-wrap justify-center items-center gap-3.5 md:gap-5 max-w-4xl mx-auto">
        <div
          v-for="tech in siteConfig.technologies"
          :key="tech.name"
          v-magnetic="0.4"
          data-cursor
          class="tech-chip group flex items-center justify-center gap-3 px-5 py-3.5 bg-white rounded-2xl border border-gray-200/80 shadow-[0_2px_10px_rgba(11,22,38,0.03)] text-gray-700 font-bold hover:text-primary-navy hover:border-primary-blue/30 hover:shadow-[0_10px_25px_rgba(23,105,255,0.08)] transition-all duration-300" dir="ltr"
        >
          <span
            class="w-7 h-7 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
            :style="{ backgroundColor: `${techMeta[tech.name]?.color || '#1769FF'}14`, color: techMeta[tech.name]?.color || '#1769FF' }"
          >
            <svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true">
              <path :d="techMeta[tech.name]?.path || ''" />
            </svg>
          </span>
          <span class="text-sm md:text-base">{{ tech.name }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
