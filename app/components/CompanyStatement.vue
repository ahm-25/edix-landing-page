<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'
import { ref } from 'vue'

const root = ref<HTMLElement | null>(null)

useGsap(root, ({ ctx }) => {
  const q = gsap.utils.selector(root.value)
  const scrub = { trigger: root.value, start: 'top bottom', end: 'bottom top', scrub: true }

  // Giant brand mark drifts sideways, glow follows the scroll
  gsap.fromTo(q('.statement-brand'), { xPercent: 25 }, { xPercent: -25, ease: 'none', scrollTrigger: scrub })
  gsap.fromTo(q('.statement-glow'), { y: -120, scale: 0.8 }, { y: 120, scale: 1.3, ease: 'none', scrollTrigger: { ...scrub } })

  document.fonts.ready.then(() => ctx.add(() => {
    const split = SplitText.create(q('.statement-title'), { type: 'lines', mask: 'lines' })
    gsap.from(split.lines, {
      yPercent: 110,
      duration: 1.1,
      stagger: 0.15,
      ease: 'power4.out',
      scrollTrigger: { trigger: root.value, start: 'top 70%', once: true },
      onComplete: () => split.revert()
    })
  }))

  revealOnScroll(q('.statement-fade'), { y: 30, stagger: 0.15, delay: 0.4 }, root.value)
})
</script>

<template>
  <section id="about" ref="root" class="py-24 md:py-28 bg-primary-navy relative overflow-hidden">
    <!-- Subtle Grid & Background Glow -->
    <div class="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] pointer-events-none"></div>
    <div class="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 pointer-events-none">
      <div class="statement-glow w-full h-full bg-primary-blue/25 rounded-full blur-[110px]"></div>
    </div>

    <div class="container mx-auto px-4 md:px-8 relative z-10 flex flex-col md:flex-row items-center gap-12 md:gap-20">

      <!-- Brand Logo / Identity -->
      <div class="w-full md:w-1/3 flex justify-center md:justify-end">
        <div class="statement-brand text-6xl md:text-8xl font-extrabold text-white/[0.06] tracking-tighter select-none" dir="ltr">
          EDIX.
        </div>
      </div>

      <!-- Statement Text -->
      <div class="w-full md:w-2/3 text-right">
        <div class="statement-fade inline-flex items-center gap-2 text-xs font-bold text-primary-blue bg-primary-blue/10 border border-primary-blue/20 px-3.5 py-1.5 rounded-full mb-6">
          <span class="w-1.5 h-1.5 rounded-full bg-primary-blue"></span>
          منهجيتنا الهندسية
        </div>
        <h2 class="statement-title text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
          نبني شركة تقنية،<br/>
          <span class="text-gray-400">وليس مجرد مشاريع.</span>
        </h2>
        <p class="statement-fade text-lg md:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl">
          نحن نركز على بناء منتجات رقمية وحلول برمجية تساعد الشركات ورواد الأعمال على تحويل أفكارهم إلى منتجات قابلة للاستخدام والنمو.
        </p>

        <!-- Engineering Pillars -->
        <div class="statement-fade grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 max-w-2xl">
          <div class="rounded-2xl bg-white/[0.04] border border-white/10 p-4 backdrop-blur-sm">
            <div class="text-white font-bold text-sm mb-1">بنية قابلة للتوسع</div>
            <div class="text-gray-400 text-xs leading-relaxed">كود منظم ومعايير أداء عالية تنمو مع عملك.</div>
          </div>
          <div class="rounded-2xl bg-white/[0.04] border border-white/10 p-4 backdrop-blur-sm">
            <div class="text-white font-bold text-sm mb-1">تصميم يركّز على التجربة</div>
            <div class="text-gray-400 text-xs leading-relaxed">واجهات واضحة وسريعة ترفع تفاعل المستخدمين.</div>
          </div>
          <div class="rounded-2xl bg-white/[0.04] border border-white/10 p-4 backdrop-blur-sm">
            <div class="text-white font-bold text-sm mb-1">شراكة مستمرة</div>
            <div class="text-gray-400 text-xs leading-relaxed">نرافقك من الإطلاق الأول إلى التطوير المستمر.</div>
          </div>
        </div>

        <NuxtLink to="#contact" class="statement-fade inline-flex items-center gap-2 text-white font-semibold hover:text-primary-blue transition-colors group">
          <span>ابدأ الحديث عن مشروعك</span>
          <ArrowLeft class="w-5 h-5 transform group-hover:-translate-x-2 transition-transform" />
        </NuxtLink>
      </div>

    </div>
  </section>
</template>
