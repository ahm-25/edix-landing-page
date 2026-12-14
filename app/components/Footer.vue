<script setup lang="ts">
import { siteConfig } from '~/data/config'
import { ref } from 'vue'
import { ArrowUp, ArrowUpLeft, Mail, Phone, MessageCircle } from '@lucide/vue'

const root = ref<HTMLElement | null>(null)
const year = new Date().getFullYear()

// Brand icons were removed from Lucide v1, so they are inlined here.
const socialIcons: Record<string, string> = {
  X: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  LinkedIn: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
  YouTube: 'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z',
}

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

useGsap(root, () => {
  const q = gsap.utils.selector(root.value)
  revealOnScroll(q('.footer-head'), { y: 40, stagger: 0.12 }, root.value)
  revealOnScroll(q('.footer-col'), { y: 30, stagger: 0.08 }, q('.footer-grid')[0])
  revealOnScroll(q('.footer-bottom'), { y: 20 }, q('.footer-bottom')[0])

  // Giant wordmark rises into place as the page bottoms out
  gsap.fromTo(q('.footer-wordmark'),
    { yPercent: 45 },
    {
      yPercent: 0,
      ease: 'none',
      scrollTrigger: { trigger: q('.footer-wordmark')[0], start: 'top bottom', end: 'bottom bottom', scrub: 1 }
    }
  )
})
</script>

<template>
  <footer ref="root" class="relative bg-primary-dark text-white overflow-hidden">
    <!-- Grid texture + glow -->
    <div class="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] pointer-events-none"></div>
    <div class="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-primary-blue/20 blur-[140px] pointer-events-none"></div>
    <div class="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary-blue/60 to-transparent"></div>

    <div class="container mx-auto px-4 md:px-8 relative z-10 pt-20 md:pt-28">

      <!-- Top: headline + direct contact -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-16 md:pb-20 border-b border-white/10">
        <div class="max-w-2xl">
          <span class="footer-head inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold text-emerald-300 mb-6">
            <span class="relative flex h-2 w-2">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
            </span>
            متاحون لمشاريع جديدة
          </span>
          <h2 class="footer-head text-3xl md:text-5xl lg:text-6xl font-extrabold leading-[1.3] tracking-normal">
            جاهز تبني منتجك
            <span class="bg-gradient-to-l from-primary-blue via-sky-400 to-cyan-300 bg-clip-text text-transparent">الرقمي القادم؟</span>
          </h2>
        </div>

        <a
          v-magnetic="0.25"
          :href="`mailto:${siteConfig.contact.email}`"
          class="footer-head group inline-flex items-center gap-4 self-start lg:self-auto rounded-full bg-white text-primary-navy ps-7 pe-2 py-2 font-bold text-lg hover:shadow-glow-lg transition-shadow duration-300"
        >
          <span dir="ltr">{{ siteConfig.contact.email }}</span>
          <span class="flex h-12 w-12 items-center justify-center rounded-full bg-primary-blue text-white transition-transform duration-500 group-hover:-rotate-45">
            <ArrowUpLeft class="h-5 w-5" />
          </span>
        </a>
      </div>

      <!-- Middle: brand + link columns -->
      <div class="footer-grid grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12 py-16">
        <div class="footer-col col-span-2 lg:col-span-4 flex flex-col gap-6">
          <NuxtLink to="/" class="text-4xl font-black tracking-tighter w-fit">
            EDIX<span class="text-primary-blue">.</span>
          </NuxtLink>
          <p class="text-gray-400 text-sm leading-relaxed max-w-sm">
            شركة تقنية متخصصة في تطوير منصات الويب والتجارة الإلكترونية ومنتجات SaaS والبرمجيات المخصصة.
          </p>
          <div class="flex gap-3">
            <a
              v-for="social in siteConfig.socials"
              :key="social.name"
              :href="social.href"
              :aria-label="social.name"
              class="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-primary-blue hover:bg-primary-blue hover:text-white hover:shadow-glow"
            >
              <svg viewBox="0 0 24 24" class="h-4 w-4 fill-current" aria-hidden="true">
                <path :d="socialIcons[social.name]" />
              </svg>
            </a>
          </div>
        </div>

        <nav class="footer-col lg:col-span-2 flex flex-col gap-3" aria-label="روابط الشركة">
          <h3 class="font-mono text-xs text-gray-500 mb-3" dir="ltr">/01 — الشركة</h3>
          <NuxtLink
            v-for="item in siteConfig.navigation"
            :key="item.name"
            :to="item.href"
            class="footer-link w-fit text-gray-300"
          >
            {{ item.name }}
          </NuxtLink>
        </nav>

        <nav class="footer-col lg:col-span-3 flex flex-col gap-3" aria-label="الخدمات">
          <h3 class="font-mono text-xs text-gray-500 mb-3" dir="ltr">/02 — الخدمات</h3>
          <NuxtLink
            v-for="service in siteConfig.services"
            :key="service.title"
            to="#services"
            class="footer-link w-fit text-gray-300"
          >
            {{ service.title }}
          </NuxtLink>
        </nav>

        <div class="footer-col col-span-2 lg:col-span-3 flex flex-col gap-3">
          <h3 class="font-mono text-xs text-gray-500 mb-3" dir="ltr">/03 — تواصل</h3>
          <a :href="`tel:${siteConfig.contact.phone}`" class="group flex items-center gap-3 w-fit text-gray-300 hover:text-white transition-colors">
            <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-colors"><Phone class="h-4 w-4" /></span>
            <span dir="ltr" class="font-mono text-sm">{{ siteConfig.contact.phone }}</span>
          </a>
          <a :href="`https://wa.me/${siteConfig.contact.whatsapp.replace('+', '')}`" target="_blank" rel="noopener" class="group flex items-center gap-3 w-fit text-gray-300 hover:text-white transition-colors">
            <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-colors"><MessageCircle class="h-4 w-4" /></span>
            <span class="text-sm">واتساب</span>
          </a>
          <a :href="`mailto:${siteConfig.contact.email}`" class="group flex items-center gap-3 w-fit text-gray-300 hover:text-white transition-colors">
            <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-colors"><Mail class="h-4 w-4" /></span>
            <span dir="ltr" class="font-mono text-sm">{{ siteConfig.contact.email }}</span>
          </a>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="footer-bottom flex flex-col-reverse md:flex-row items-center justify-between gap-6 py-8 border-t border-white/10 text-sm text-gray-500">
        <p>© {{ year }} EDIX. جميع الحقوق محفوظة.</p>
        <div class="flex items-center gap-6">
          <NuxtLink to="#" class="hover:text-white transition-colors">سياسة الخصوصية</NuxtLink>
          <NuxtLink to="#" class="hover:text-white transition-colors">شروط الاستخدام</NuxtLink>
          <button
            type="button"
            aria-label="العودة للأعلى"
            class="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-gray-300 transition-all duration-300 hover:border-primary-blue hover:bg-primary-blue hover:text-white"
            @click="scrollToTop"
          >
            <ArrowUp class="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>

    <!-- Giant wordmark -->
    <div class="relative z-0 select-none pointer-events-none overflow-hidden" aria-hidden="true">
      <div
        dir="ltr"
        class="footer-wordmark text-center font-black leading-[0.75] tracking-tighter text-[28vw] bg-gradient-to-b from-white/[0.12] to-transparent bg-clip-text text-transparent -mb-[3vw]"
      >
        EDIX
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-link {
  position: relative;
  transition: color 0.3s, transform 0.3s;
}
.footer-link::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: -2px;
  height: 1px;
  width: 100%;
  background: #1769FF;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.4s cubic-bezier(.2, .8, .2, 1);
}
.footer-link:hover {
  color: #fff;
  transform: translateX(-4px);
}
.footer-link:hover::after {
  transform: scaleX(1);
}
</style>
