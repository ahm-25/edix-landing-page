<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { siteConfig } from '~/data/config'
import { Menu, X, MessageCircle } from '@lucide/vue'

const header = ref<HTMLElement | null>(null)
const isScrolled = ref(false)

useGsap(header, () => {
  const q = gsap.utils.selector(header.value)
  gsap.from(q('.nav-inner'), { y: -16, duration: 0.6, ease: 'power3.out', clearProps: 'transform' })
})
const isMobileMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header 
    ref="header"
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b',
      isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-[0_4px_30px_rgba(11,22,38,0.06)] border-gray-200/60 py-3' : 'bg-transparent border-transparent py-5'
    ]"
  >
    <div class="nav-inner container mx-auto px-4 md:px-8 flex items-center justify-between">
      
      <!-- Right Side (RTL) - Logo -->
      <NuxtLink to="/" class="flex items-center gap-2.5 relative z-50 group" aria-label="EDIX الرئيسية">
        <span class="w-9 h-9 rounded-xl bg-primary-navy text-white flex items-center justify-center shadow-sm group-hover:bg-primary-blue transition-colors duration-300">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 7h10M5 12h7M5 17h10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="18.5" cy="12" r="2.2" fill="#1769FF" class="group-hover:fill-white transition-colors duration-300"/>
          </svg>
        </span>
        <span class="text-2xl font-black text-primary-navy tracking-tighter" dir="ltr">EDIX<span class="text-primary-blue">.</span></span>
      </NuxtLink>

      <!-- Center - Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-1 bg-white/75 backdrop-blur-md px-2 py-1.5 rounded-full border border-gray-200/70 shadow-[0_2px_12px_rgba(11,22,38,0.04)]" aria-label="التنقل الرئيسي">
        <NuxtLink 
          v-for="item in siteConfig.navigation" 
          :key="item.name" 
          :to="item.href"
          class="nav-link relative px-4 py-1.5 rounded-full text-sm font-semibold text-gray-700 hover:text-primary-navy hover:bg-white transition-colors duration-200 whitespace-nowrap"
        >
          {{ item.name }}
        </NuxtLink>
      </nav>

      <!-- Left Side (RTL) - CTA & WhatsApp -->
      <div class="hidden md:flex items-center gap-3">
        <a
          :href="`https://wa.me/${siteConfig.contact.whatsapp.replace('+', '')}`"
          target="_blank"
          rel="noopener"
          aria-label="تواصل عبر واتساب"
          class="w-9 h-9 rounded-xl border border-gray-200/80 bg-white/80 flex items-center justify-center text-gray-600 hover:text-emerald-600 hover:border-emerald-200 hover:bg-emerald-50 transition-all duration-300"
        >
          <MessageCircle class="w-4 h-4" />
        </a>
        <div v-magnetic="0.35">
          <AppButton to="#contact" variant="primary" size="sm">
            ابدأ مشروعك
          </AppButton>
        </div>
      </div>

      <!-- Mobile Menu Toggle -->
      <button 
        type="button"
        class="md:hidden relative z-50 p-2 rounded-xl text-primary-navy hover:bg-gray-100/80 transition-colors"
        :aria-expanded="isMobileMenuOpen"
        aria-label="قائمة التنقل"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <Menu v-if="!isMobileMenuOpen" class="w-6 h-6" />
        <X v-else class="w-6 h-6" />
      </button>
    </div>

    <!-- Mobile Navigation Drawer (teleported: a blurred header would otherwise clip a fixed child) -->
    <Teleport to="body">
    <div 
      :class="[
        'fixed inset-0 bg-white/95 backdrop-blur-xl z-[45] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] md:hidden pt-24 px-6 flex flex-col',
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      ]"
    >
      <nav class="flex flex-col gap-3 text-right mb-12">
        <NuxtLink 
          v-for="item in siteConfig.navigation" 
          :key="item.name" 
          :to="item.href"
          class="text-xl font-bold text-primary-navy py-3 px-4 rounded-2xl hover:bg-primary-light/60 hover:text-primary-blue transition-colors"
          @click="isMobileMenuOpen = false"
        >
          {{ item.name }}
        </NuxtLink>
      </nav>

      <div class="flex flex-col gap-3 mt-auto mb-8">
        <a
          :href="`https://wa.me/${siteConfig.contact.whatsapp.replace('+', '')}`"
          target="_blank"
          rel="noopener"
          class="flex items-center justify-center gap-2 py-3.5 border border-gray-200 rounded-xl text-primary-navy font-semibold hover:border-emerald-300 hover:bg-emerald-50/50 transition-colors"
          @click="isMobileMenuOpen = false"
        >
          <MessageCircle class="w-5 h-5 text-emerald-600" />
          <span>تواصل عبر واتساب</span>
        </a>
        <AppButton to="#contact" variant="primary" class="w-full justify-center" @click="isMobileMenuOpen = false">
          ابدأ مشروعك
        </AppButton>
      </div>
    </div>
    </Teleport>
  </header>
</template>
