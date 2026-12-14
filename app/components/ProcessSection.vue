<script setup lang="ts">
import { siteConfig } from '~/data/config'
import * as icons from '@lucide/vue'
import { ref } from 'vue'

const root = ref<HTMLElement | null>(null)

useGsap(root, () => {
  const q = gsap.utils.selector(root.value)
  const steps = q('.process-steps')[0]

  // Connecting line draws right → left (RTL) as you scroll through the steps
  gsap.fromTo(q('.process-line'), { scaleX: 0 }, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { trigger: steps, start: 'top 75%', end: 'bottom 55%', scrub: 0.6 }
  })

  revealOnScroll(q('.process-step'), { y: 60, duration: 1, stagger: 0.2 }, steps)
  revealOnScroll(q('.process-icon'), {
    y: 0,
    scale: 0,
    ease: 'back.out(2.5)',
    duration: 0.8,
    stagger: 0.2,
    delay: 0.2
  }, steps)
})

const resolveIcon = (iconName: string) => {
  const name = iconName.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('')
  return (icons as any)[name] || icons.Circle
}
</script>

<template>
  <section id="process" ref="root" class="py-24 bg-white overflow-hidden">
    <div class="container mx-auto px-4 md:px-8">
      <SectionHeading
        eyebrow="طريقة العمل"
        title="كيف نحول الفكرة إلى منتج؟"
        subtitle="أربع مراحل واضحة، وتواصل مستمر معك في كل خطوة."
        centered
        class="!mb-20"
      />

      <div class="relative">
        <!-- Connecting Line for Desktop (RTL specific logic) -->
        <div class="hidden md:block absolute top-6 right-[12%] left-[12%] h-[2px] bg-gray-100 z-0">
          <div class="process-line h-full w-full origin-right bg-gradient-to-l from-primary-blue to-blue-300"></div>
        </div>

        <div class="process-steps flex flex-col md:flex-row gap-8 md:gap-4 relative z-10">
          <div
            v-for="(step, index) in siteConfig.process"
            :key="step.title"
            class="process-step flex-1 flex flex-row md:flex-col items-start md:items-center text-right md:text-center group relative p-4 md:p-5 rounded-3xl transition-colors duration-300 hover:bg-background-alt/70"
          >

            <!-- Icon & Number Circle -->
            <div class="process-icon relative w-14 h-14 shrink-0 bg-white border-2 border-primary-light shadow-[0_0_0_8px_#fff,0_4px_14px_rgba(23,105,255,0.08)] rounded-full flex items-center justify-center text-primary-blue mb-0 md:mb-6 ml-5 md:ml-0 group-hover:border-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-all duration-300 z-10">
              <component :is="resolveIcon(step.icon)" class="w-6 h-6" />
              <!-- Number badge -->
              <div class="absolute -top-2 -right-2 w-7 h-7 bg-primary-navy rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                {{ step.number }}
              </div>
            </div>

            <!-- Content -->
            <div>
              <h4 class="text-xl font-bold text-primary-navy mb-2 group-hover:text-primary-blue transition-colors duration-300">{{ step.title }}</h4>
              <p class="text-gray-500 text-sm md:text-base leading-relaxed">{{ step.description }}</p>
            </div>

            <!-- Mobile Connecting Line -->
            <div v-if="index !== siteConfig.process.length - 1" class="md:hidden absolute right-11 w-[2px] h-[calc(100%-2.5rem)] top-16 bg-gray-100 -z-10"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
