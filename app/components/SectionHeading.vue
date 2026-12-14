<script setup lang="ts">
import { ref } from 'vue'

const root = ref<HTMLElement | null>(null)

useGsap(root, ({ ctx }) => {
  const children = Array.from(root.value!.children) as HTMLElement[]
  const eyebrow = children.find(el => el.dataset.part === 'eyebrow')
  const title = children.find(el => el.tagName === 'H2')!
  const subtitle = children.find(el => el.tagName === 'P')
  if (eyebrow) revealOnScroll(eyebrow, { y: 16, duration: 0.7 })

  // Title rises word by word from behind a mask (words, not letters, so Arabic letters stay joined)
  gsap.set(title, { autoAlpha: 0 })
  document.fonts.ready.then(() => ctx.add(() => {
    const split = SplitText.create(title, { type: 'words', mask: 'words' })
    gsap.set(title, { autoAlpha: 1 })
    gsap.from(split.words, {
      yPercent: 120,
      rotate: 4,
      duration: 1,
      stagger: 0.07,
      ease: 'power4.out',
      scrollTrigger: { trigger: title, start: 'top 85%', once: true },
      onComplete: () => split.revert()
    })
  }))

  if (subtitle) revealOnScroll(subtitle, { y: 30, delay: 0.25 })
})

defineProps<{
  eyebrow?: string
  title: string
  subtitle?: string
  centered?: boolean
}>()
</script>

<template>
  <div ref="root" :class="['mb-14 md:mb-16', centered ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl']">
    <div v-if="eyebrow" data-part="eyebrow" class="inline-flex items-center gap-2 mb-4 text-sm font-bold text-primary-blue">
      <span class="w-6 h-[2px] rounded-full bg-primary-blue"></span>
      {{ eyebrow }}
    </div>
    <h2 class="text-3xl md:text-[2.6rem] md:leading-[1.35] font-extrabold text-primary-navy mb-4 tracking-normal">{{ title }}</h2>
    <p v-if="subtitle" class="text-gray-500 text-lg md:text-xl leading-relaxed">
      {{ subtitle }}
    </p>
  </div>
</template>
