<script setup lang="ts">
import { ref } from 'vue'
import { siteConfig } from '~/data/config'
import { MessageCircle, Mail, Copy, Check } from '@lucide/vue'

const root = ref<HTMLElement | null>(null)
const copied = ref(false)

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(siteConfig.contact.email)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2200)
  } catch {
    // Fallback: open mailto if clipboard is unavailable
    window.location.href = `mailto:${siteConfig.contact.email}`
  }
}

useGsap(root, () => {
  const q = gsap.utils.selector(root.value)

  gsap.timeline({
    defaults: { ease: 'power4.out' },
    scrollTrigger: { trigger: root.value, start: 'top 75%', once: true }
  })
    .from(q('.cta-card'), { autoAlpha: 0, y: 80, scale: 0.9, duration: 1.2 })
    .from(q('.cta-item'), { autoAlpha: 0, y: 30, duration: 0.9, stagger: 0.12, clearProps: 'transform,opacity,visibility' }, 0.35)

  // Decorative blobs breathe with the scroll
  gsap.to(q('.cta-blob'), {
    scale: 1.6,
    rotate: 45,
    ease: 'none',
    stagger: 0.2,
    scrollTrigger: { trigger: root.value, start: 'top bottom', end: 'bottom top', scrub: 1 }
  })
})
</script>

<template>
  <section id="contact" ref="root" class="py-24 md:py-28 bg-white">
    <div class="container mx-auto px-4 md:px-8 text-center">
      <div v-tilt="3" class="max-w-5xl mx-auto">
      <div class="cta-card max-w-5xl mx-auto rounded-[2rem] p-10 md:p-20 bg-gradient-to-br from-primary-blue via-[#1257D6] to-primary-navy shadow-[0_30px_80px_-20px_rgba(23,105,255,0.45)] relative overflow-hidden">

        <div class="relative z-10">
          <h2 class="cta-item text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
            لديك فكرة؟ لنبدأ بناءها معًا.
          </h2>
          <p class="cta-item text-lg md:text-xl text-blue-100/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            أخبرنا عن فكرتك وسنساعدك على تحويلها إلى خطوات واضحة ومنتج رقمي قابل للتنفيذ.
          </p>

          <div class="cta-item flex flex-col sm:flex-row items-center justify-center gap-4">
            <div v-magnetic class="w-full sm:w-auto">
            <AppButton :href="`https://wa.me/${siteConfig.contact.whatsapp.replace('+', '')}`" target="_blank" rel="noopener" variant="secondary" size="lg" class="w-full sm:w-auto min-w-[200px] gap-2.5 !border-white !text-primary-navy font-bold hover:!bg-blue-50">
              <MessageCircle class="w-5 h-5 text-emerald-600" />
              تواصل عبر واتساب
            </AppButton>
            </div>
            <div v-magnetic class="w-full sm:w-auto">
            <AppButton :href="`mailto:${siteConfig.contact.email}`" variant="ghost" size="lg" class="w-full sm:w-auto min-w-[200px] gap-2.5 !text-white border border-white/30 hover:!bg-white/10">
              <Mail class="w-5 h-5" />
              أرسل بريدًا إلكترونيًا
            </AppButton>
            </div>
          </div>

          <!-- Quick copy email pill -->
          <div class="cta-item mt-7 flex justify-center">
            <button
              type="button"
              class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-mono text-blue-100 transition-colors"
              dir="ltr"
              @click="copyEmail"
            >
              <span>{{ siteConfig.contact.email }}</span>
              <Check v-if="copied" class="w-3.5 h-3.5 text-emerald-300" />
              <Copy v-else class="w-3.5 h-3.5 opacity-75" />
              <span v-if="copied" class="font-sans text-emerald-200" dir="rtl">تم النسخ</span>
            </button>
          </div>
        </div>

        <!-- Decoration -->
        <div class="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"></div>
        <div class="cta-blob absolute -top-24 -right-24 w-72 h-72 bg-white/20 rounded-full blur-3xl"></div>
        <div class="cta-blob absolute -bottom-32 -left-24 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl"></div>
      </div>
      </div>
    </div>
  </section>
</template>
