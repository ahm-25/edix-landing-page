<script setup lang="ts">
import { siteConfig } from '~/data/config'
import * as icons from '@lucide/vue'
import { ref } from 'vue'

const root = ref<HTMLElement | null>(null)

useGsap(root, () => {
  const q = gsap.utils.selector(root.value)
  revealOnScroll(q('.service-card'), {
    y: 90,
    rotateX: -15,
    transformPerspective: 1000,
    transformOrigin: 'top center',
    duration: 1.1,
    stagger: 0.15
  }, q('.service-grid')[0])
  revealOnScroll(q('.service-icon'), {
    y: 0,
    scale: 0,
    rotate: -90,
    ease: 'back.out(2)',
    duration: 0.8,
    stagger: 0.15,
    delay: 0.35
  }, q('.service-grid')[0])
})

const resolveIcon = (iconName: string) => {
  const name = iconName.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('')
  return (icons as any)[name] || icons.Circle
}
</script>

<template>
  <section id="services" ref="root" class="py-24 bg-white">
    <div class="container mx-auto px-4 md:px-8">
      <SectionHeading
        eyebrow="خدماتنا"
        title="ما الذي نبنيه؟" 
        subtitle="نساعد الشركات والأفراد على تحويل احتياجاتهم إلى منتجات رقمية قابلة للاستخدام والنمو." 
        centered 
      />
      
      <div class="service-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        <div
          v-for="service in siteConfig.services"
          :key="service.title"
          v-tilt="7"
          class="h-full"
        >
        <NuxtLink
          to="#contact"
          class="service-card h-full flex flex-col group bg-white rounded-3xl p-8 border border-gray-100/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-primary-blue/20 hover:shadow-[0_20px_40px_rgba(23,105,255,0.08)] hover:-translate-y-2 transition-all duration-500 relative overflow-hidden z-10"
        >
          <!-- Interactive Spotlight + Hover Gradient Background -->
          <div class="tilt-spotlight absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none"></div>
          <div class="absolute inset-0 bg-gradient-to-br from-primary-light/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none"></div>
          
          <!-- Subtle Number -->
          <div class="absolute top-7 left-7 text-sm font-black tracking-widest text-gray-300 group-hover:text-primary-blue transition-colors duration-500 pointer-events-none" dir="ltr">
            {{ service.number }}
          </div>
          
          <div class="service-icon mb-8 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-light/60 text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-glow group-hover:-rotate-3">
            <component :is="resolveIcon(service.icon)" class="w-7 h-7" />
          </div>
          
          <h3 class="text-xl font-bold text-primary-navy mb-3 relative z-10 group-hover:text-primary-blue transition-colors duration-300">{{ service.title }}</h3>
          <p class="text-gray-500 leading-relaxed relative z-10 mb-8 font-medium">{{ service.description }}</p>
          
          <!-- Bottom action row -->
          <div class="mt-auto pt-4 border-t border-gray-100/80 flex items-center justify-between">
            <span class="text-xs font-bold text-gray-400 group-hover:text-primary-blue transition-colors duration-300">ابدأ مشروعك</span>
            <div class="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-primary-blue group-hover:shadow-glow transition-all duration-500">
              <icons.ArrowLeft class="w-4 h-4 text-gray-400 group-hover:text-white group-hover:-translate-x-0.5 transition-all duration-300" />
            </div>
          </div>
        </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
