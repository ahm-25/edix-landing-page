<script setup lang="ts">
import { ref, computed } from 'vue'
import { siteConfig } from '~/data/config'
import { Play, ShoppingBag, Check } from '@lucide/vue'

const root = ref<HTMLElement | null>(null)

// --- Mini store in the phone mockup (hoodie on a spring, inspired by physical product UIs) ---
const swing = ref<HTMLElement | null>(null)
const hoodieColors = [
  { name: 'Blue', hex: '#1769FF', ink: '#FFFFFF', string: '#BFD6FF' },
  { name: 'Orange', hex: '#F97316', ink: '#FFFFFF', string: '#FED7AA' },
  { name: 'Heather', hex: '#D1D5DB', ink: '#0B1626', string: '#9CA3AF' },
  { name: 'Navy', hex: '#0B1626', ink: '#FFFFFF', string: '#475569' }
]
const sizes = ['S', 'M', 'L', 'XL']
const colorIndex = ref(0)
const size = ref('L')
const currentColor = computed(() => hoodieColors[colorIndex.value]!)
const bagState = ref<'idle' | 'adding' | 'done'>('idle')
let userInteracted = false

// Replaced with a real spring impulse once motion is allowed (see useGsap below)
let kick = (_velocity: number) => {}
const nudge = (v: number) => kick(v)

const pickColor = (i: number, fromUser = true) => {
  if (fromUser) userInteracted = true
  if (i === colorIndex.value) return
  kick(i > colorIndex.value ? 130 : -130)
  colorIndex.value = i
}

const addToBag = () => {
  userInteracted = true
  if (bagState.value !== 'idle') return
  bagState.value = 'adding'
  kick(-80)
  setTimeout(() => { bagState.value = 'done' }, 1100)
  setTimeout(() => { bagState.value = 'idle' }, 2600)
}

useGsap(root, ({ ctx, isDesktop }) => {
  const q = gsap.utils.selector(root.value)
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.15 })

  // Headline: reveal line by line once fonts are ready (line breaks depend on the font)
  document.fonts.ready.then(() => ctx.add(() => {
    const [title] = q('.hero-title')
    const split = SplitText.create(title, { type: 'lines', mask: 'lines' })
    gsap.set(title, { autoAlpha: 1 })
    gsap.from(split.lines, {
      yPercent: 110,
      duration: 1.2,
      stagger: 0.12,
      ease: 'power4.out',
      onComplete: () => split.revert()
    })
  }))

  // Intro: badge → copy → CTAs
  tl.fromTo(q('.hero-badge'), { autoAlpha: 0, y: 20, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.8 })
    .fromTo(q('.hero-copy'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.6)
    .fromTo(q('.hero-cta'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.75)

  // Visual composition: dashboard rises, bars grow, side cards fly in
    .fromTo(q('.hero-dashboard'),
      { autoAlpha: 0, y: 80, rotateX: 18, scale: 0.92, transformPerspective: 1200 },
      { autoAlpha: 1, y: 0, rotateX: 0, scale: 1, duration: 1.4 }, 0.3)
    .from(q('.hero-bar'), { scaleY: 0, transformOrigin: 'bottom', duration: 1, stagger: 0.06, ease: 'expo.out' }, 0.9)
    .fromTo(q('.hero-code'), { autoAlpha: 0, x: -80, rotate: -12 }, { autoAlpha: 1, x: 0, rotate: 0, duration: 1.2, ease: 'back.out(1.4)' }, 0.9)
    .fromTo(q('.hero-phone'), { autoAlpha: 0, x: 80, y: 60, rotate: 12 }, { autoAlpha: 1, x: 0, y: 0, rotate: 0, duration: 1.2, ease: 'back.out(1.4)' }, 1.05)

  // Scroll-out parallax
  const scrollOut = { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true }
  gsap.to(q('.hero-text'), { yPercent: -25, opacity: 0.2, ease: 'none', scrollTrigger: scrollOut })
  gsap.to(q('.hero-visual'), { yPercent: -12, ease: 'none', scrollTrigger: { ...scrollOut } })

  // Hoodie pendulum: damped spring integrated on GSAP's ticker
  let angle = 0
  let velocity = 0
  const setRotation = gsap.quickSetter(swing.value, 'rotation', 'deg')
  const step = (_t: number, deltaMs: number) => {
    const dt = Math.min(deltaMs / 1000, 1 / 30)
    velocity += (-70 * angle - 3.2 * velocity) * dt
    angle = gsap.utils.clamp(-28, 28, angle + velocity * dt)
    setRotation(angle)
  }
  gsap.ticker.add(step)
  kick = (v: number) => { velocity += v }

  // Auto-demo: cycle colours until the visitor plays with it
  const autoplay = gsap.delayedCall(3.2, function cycle() {
    if (!userInteracted) pickColor((colorIndex.value + 1) % hoodieColors.length, false)
    autoplay.restart(true)
  })

  const stopPendulum = () => {
    gsap.ticker.remove(step)
    kick = () => {}
  }

  if (!isDesktop) return stopPendulum

  // Mouse parallax with a different depth per layer
  const layers = [
    { el: q('.hero-dashboard-depth')[0], depth: 14 },
    { el: q('.hero-code-depth')[0], depth: 34 },
    { el: q('.hero-phone-depth')[0], depth: 26 },
    { el: q('.hero-blob')[0], depth: -40 }
  ].map(({ el, depth }) => ({
    depth,
    x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
    y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' })
  }))

  // Moving the mouse also nudges the hanging hoodie, like air pushing it
  let lastX: number | null = null
  const onMove = (e: MouseEvent) => {
    const nx = e.clientX / window.innerWidth - 0.5
    const ny = e.clientY / window.innerHeight - 0.5
    layers.forEach(l => { l.x(nx * l.depth); l.y(ny * l.depth) })
    if (lastX !== null) kick(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.5))
    lastX = e.clientX
  }
  window.addEventListener('mousemove', onMove)
  return () => {
    window.removeEventListener('mousemove', onMove)
    stopPendulum()
  }
})
</script>

<template>
  <section ref="root" class="relative overflow-hidden bg-white pt-32 pb-20 md:pt-40 md:pb-28">
    <!-- Premium Gradient Background & Blobs -->
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-light/60 via-white to-white"></div>
    <div class="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,#E5EDFB_1px,transparent_1px),linear-gradient(to_bottom,#E5EDFB_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"></div>
    <div class="hero-blob absolute top-0 right-0 -mt-20 -mr-20 w-[500px] h-[500px]">
      <div class="w-full h-full bg-primary-blue/10 rounded-full blur-[100px] animate-blob"></div>
    </div>
    <div class="absolute bottom-0 left-10 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[80px] animate-blob animation-delay-2000"></div>

    <div class="container mx-auto px-4 md:px-8 relative z-10">
      <div class="flex flex-col lg:flex-row items-center gap-14 lg:gap-16">
        
        <!-- Text Content -->
        <div class="hero-text flex-1 text-center lg:text-right max-w-2xl mx-auto lg:mx-0">
          <div class="hero-badge hero-reveal inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary-blue/5 border border-primary-blue/10 text-primary-navy font-bold text-sm mb-8 transition-transform hover:-translate-y-0.5">
            <span class="w-3 h-[3px] bg-primary-blue rounded-full opacity-80"></span>
            نحوّل الأفكار إلى منتجات رقمية
          </div>
          <h1 class="hero-title hero-reveal text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-extrabold text-primary-navy leading-[1.3] mb-6 tracking-normal">
            نبني البرمجيات التي تدفع أعمالك إلى <span class="text-transparent bg-clip-text bg-gradient-to-l from-primary-blue to-blue-400">الأمام.</span>
          </h1>
          <p class="hero-copy hero-reveal text-lg md:text-xl text-gray-500 mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0 font-medium">
            نصمم ونطور مواقع ومنصات وتطبيقات رقمية عالية الجودة، من الفكرة الأولى وحتى الإطلاق والنمو.
          </p>
          
          <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <div v-magnetic="0.3" class="w-full sm:w-auto">
            <AppButton to="#contact" variant="primary" size="lg" class="hero-cta hero-reveal w-full sm:w-auto min-w-[180px] shadow-glow hover:shadow-glow-lg transition-all">
              ابدأ مشروعك
            </AppButton>
            </div>
            <div v-magnetic="0.3" class="w-full sm:w-auto">
            <AppButton to="#projects" variant="outline" size="lg" class="hero-cta hero-reveal w-full sm:w-auto min-w-[180px] gap-2.5 group hover:bg-gray-50/80 transition-all border">
              <div class="w-7 h-7 rounded-full bg-primary-blue/10 flex items-center justify-center group-hover:bg-primary-blue/20 transition-colors">
                <Play class="w-3.5 h-3.5 text-primary-blue fill-primary-blue" />
              </div>
              شاهد أعمالنا
            </AppButton>
            </div>
          </div>

          <div class="hero-cta hero-reveal mt-12 flex flex-col sm:flex-row items-center lg:items-center gap-3 sm:gap-4 text-sm">
            <span class="text-gray-400 font-semibold whitespace-nowrap">وثق بنا:</span>
            <div class="flex flex-wrap justify-center lg:justify-start gap-2">
              <NuxtLink
                v-for="p in siteConfig.projects"
                :key="p.id"
                to="#projects"
                class="px-3 py-1 rounded-full bg-gray-100/80 border border-gray-200/70 text-xs font-bold text-gray-600 hover:text-primary-blue hover:border-primary-blue/30 hover:bg-primary-light/50 transition-all"
              >
                {{ p.name }}
              </NuxtLink>
            </div>
          </div>
        </div>

        <!-- UI Composition Visual -->
        <div class="hero-visual flex-1 w-full max-w-2xl lg:max-w-none relative mt-6 lg:mt-0 lg:h-[560px] flex items-center justify-center">
          
          <!-- Decorative Background Elements for Mockup -->
          <div class="absolute inset-0 bg-gradient-to-tr from-primary-light/50 to-transparent rounded-full blur-3xl transform -rotate-12 scale-110"></div>
          
          <!-- Main Dashboard Mockup -->
          <div class="hero-dashboard-depth relative w-full max-w-lg z-20">
          <div class="hero-dashboard hero-reveal relative w-full bg-white/80 backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white p-2 transform transition-all duration-700 hover:-translate-y-4 hover:shadow-[0_30px_60px_-15px_rgba(23,105,255,0.15)] animate-float z-20">
            <div class="bg-gray-50/50 rounded-xl overflow-hidden border border-gray-100/50 backdrop-blur-sm">
              <!-- Header -->
              <div class="h-14 border-b border-gray-200/50 flex items-center px-5 gap-4 bg-white/60">
                <div class="flex gap-1.5">
                  <div class="w-3 h-3 rounded-full bg-red-400"></div>
                  <div class="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div class="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div class="text-primary-navy font-bold text-base ml-2 whitespace-nowrap">EDIX Studio</div>
                <div class="hidden sm:flex items-center gap-6 text-xs font-semibold text-gray-400 mx-auto">
                  <span class="text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">Overview</span>
                  <span class="hover:text-gray-600 transition-colors cursor-pointer">Analytics</span>
                  <span class="hover:text-gray-600 transition-colors cursor-pointer">Reports</span>
                </div>
                <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary-blue to-blue-600 shadow-sm mr-auto border-2 border-white"></div>
              </div>
              <!-- Body -->
              <div class="p-6 h-[340px] flex flex-col gap-5 bg-gradient-to-b from-gray-50/30 to-white/30">
                <!-- Top Stats -->
                <div class="flex gap-4">
                  <div class="flex-1 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-sm border border-gray-100 text-right">
                    <div class="flex items-center justify-between mb-3">
                      <div class="w-9 h-9 rounded-lg bg-primary-light flex items-center justify-center text-primary-blue">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                      </div>
                      <span class="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full" dir="ltr">+24%</span>
                    </div>
                    <div class="text-[11px] font-semibold text-gray-400 mb-0.5">نمو التحويلات</div>
                    <div class="text-xl font-black text-primary-navy" dir="ltr">148.4K</div>
                  </div>
                  <div class="flex-1 bg-primary-navy p-4 rounded-xl shadow-glow border border-primary-navy/80 relative overflow-hidden group text-right">
                    <div class="absolute inset-0 bg-gradient-to-br from-primary-blue/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div class="flex items-center justify-between mb-3 relative z-10">
                      <div class="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white backdrop-blur-sm border border-white/10">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                      </div>
                      <span class="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300 bg-emerald-400/10 px-2 py-0.5 rounded-full">
                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        Live
                      </span>
                    </div>
                    <div class="text-[11px] font-medium text-blue-100/70 mb-0.5 relative z-10">استقرار النظام</div>
                    <div class="text-xl font-black text-white relative z-10" dir="ltr">99.98%</div>
                  </div>
                </div>
                <!-- Chart Area -->
                <div class="flex-1 bg-white/90 backdrop-blur-md rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col">
                  <div class="flex justify-between items-center mb-5">
                    <span class="text-xs font-bold text-primary-navy">أداء المنصة الأسبوعي</span>
                    <span class="text-[10px] font-bold text-primary-blue bg-primary-light px-2.5 py-1 rounded-full border border-primary-blue/10">آخر 7 أيام</span>
                  </div>
                  <div class="flex items-end gap-3 h-full pb-2">
                    <div class="hero-bar flex-1 bg-primary-blue/20 rounded-t-md h-[40%] hover:bg-primary-blue/35 transition-colors duration-300"></div>
                    <div class="hero-bar flex-1 bg-primary-blue/20 rounded-t-md h-[60%] hover:bg-primary-blue/35 transition-colors duration-300"></div>
                    <div class="hero-bar flex-1 bg-primary-blue/20 rounded-t-md h-[50%] hover:bg-primary-blue/35 transition-colors duration-300"></div>
                    <div class="hero-bar flex-1 bg-primary-blue/25 rounded-t-md h-[80%] hover:bg-primary-blue/40 transition-colors duration-300"></div>
                    <div class="hero-bar flex-1 bg-gradient-to-t from-primary-blue to-blue-400 rounded-t-md h-[100%] shadow-[0_0_15px_rgba(23,105,255,0.4)] relative">
                       <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary-navy text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg whitespace-nowrap">
                         +240%
                         <div class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary-navy transform rotate-45"></div>
                       </div>
                    </div>
                    <div class="hero-bar flex-1 bg-primary-blue/20 rounded-t-md h-[70%] hover:bg-primary-blue/35 transition-colors duration-300"></div>
                    <div class="hero-bar flex-1 bg-primary-blue/25 rounded-t-md h-[90%] hover:bg-primary-blue/40 transition-colors duration-300"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>

          <!-- Floating Elements -->
          <div class="hero-code-depth absolute -left-4 lg:-left-14 bottom-10 lg:bottom-16 w-56 hidden sm:block z-30">
          <div class="hero-code hero-reveal">
          <div class="bg-[#0B1626]/95 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-gray-700/50 transform -rotate-3 animate-float-delayed group hover:rotate-0 transition-transform duration-500">
            <div class="flex justify-between items-center mb-4">
              <div class="text-xs text-gray-400 font-mono">App.vue</div>
              <div class="flex gap-1.5">
                <div class="w-2.5 h-2.5 rounded-full bg-red-400/80"></div>
                <div class="w-2.5 h-2.5 rounded-full bg-yellow-400/80"></div>
                <div class="w-2.5 h-2.5 rounded-full bg-green-400/80"></div>
              </div>
            </div>
            <div class="space-y-2.5 font-mono text-sm">
              <div class="flex gap-2"><span class="text-pink-400">const</span><span class="text-blue-300">build</span><span class="text-gray-400">=</span><span class="text-yellow-200">()</span><span class="text-gray-400">=></span><span class="text-yellow-200">{</span></div>
              <div class="h-2 w-3/4 bg-gray-600/50 rounded ml-4 group-hover:bg-primary-blue/50 transition-colors"></div>
              <div class="h-2 w-1/2 bg-gray-600/50 rounded ml-4"></div>
              <div class="text-yellow-200">}</div>
            </div>
          </div>
          </div>
          </div>

          <div class="hero-phone-depth absolute -right-8 lg:-right-12 -bottom-10 w-52 h-[380px] hidden sm:block z-30">
          <div class="hero-phone hero-reveal w-full h-full">
          <div class="relative w-full h-full bg-[#FAFAF7] rounded-[2.5rem] shadow-2xl border-[6px] border-[#0B1626] overflow-hidden transform rotate-6 animate-float group hover:rotate-0 transition-transform duration-500 hover:shadow-glow-lg" dir="ltr">
            <!-- Notch -->
            <div class="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#0B1626] rounded-full z-20"></div>

            <!-- Rope + hanging hoodie -->
            <div class="relative h-[168px] pt-7">
              <div class="absolute top-7 inset-x-0 h-px bg-gray-300"></div>
              <div ref="swing" class="hero-swing relative mx-auto w-[124px] origin-top will-change-transform cursor-grab" data-cursor @click="nudge(110)">
                <svg viewBox="0 0 100 100" class="w-full drop-shadow-[0_14px_14px_rgba(0,0,0,0.18)]" aria-hidden="true">
                  <!-- hanger -->
                  <path d="M50 0 v6 q6 0 6 5 q0 4 -6 5" fill="none" stroke="#9CA3AF" stroke-width="1.6" stroke-linecap="round" />
                  <path d="M50 16 L30 26 M50 16 L70 26" stroke="#9CA3AF" stroke-width="1.6" stroke-linecap="round" />
                  <!-- hoodie -->
                  <g :style="{ fill: currentColor.hex }" class="transition-[fill] duration-500">
                    <path d="M36 26 Q50 33 64 26 L82 33 L94 68 L83 72 L76 52 L76 98 L24 98 L24 52 L17 72 L6 68 L18 33 Z" />
                    <path d="M37 27 Q50 9 63 27 Q50 38 37 27 Z" style="filter: brightness(0.86)" />
                  </g>
                  <path d="M36 74 L64 74 L60 87 L40 87 Z" fill="#000" opacity="0.1" />
                  <path d="M46 31 v14 M54 31 v14" :stroke="currentColor.string" stroke-width="1.2" stroke-linecap="round" />
                  <text x="50" y="62" text-anchor="middle" font-size="9" font-weight="800" :fill="currentColor.ink" font-family="Cairo, sans-serif">EDIX</text>
                </svg>
              </div>
            </div>

            <!-- Product info -->
            <div class="px-4 text-center">
              <div class="text-[9px] tracking-[0.2em] text-gray-400 font-semibold">01 / 04</div>
              <div class="text-[15px] font-bold text-primary-navy font-serif leading-tight mt-0.5">EDIX Hoodie</div>
              <div class="text-[11px] text-gray-500 mt-0.5">$75.00</div>
            </div>

            <!-- Colors -->
            <div class="flex justify-center gap-2 mt-3">
              <button
                v-for="(c, i) in hoodieColors"
                :key="c.name"
                type="button"
                :aria-label="c.name"
                :class="['w-4 h-4 rounded-full ring-offset-2 ring-offset-[#FAFAF7] transition-all duration-300', i === colorIndex ? 'ring-2 ring-primary-navy scale-110' : 'ring-0 hover:scale-110']"
                :style="{ backgroundColor: c.hex }"
                @click.stop="pickColor(i)"
              ></button>
            </div>

            <!-- Sizes -->
            <div class="flex justify-center gap-1.5 mt-3">
              <button
                v-for="s in sizes"
                :key="s"
                type="button"
                :class="['w-8 h-6 rounded-md text-[10px] font-bold transition-colors duration-300', s === size ? 'bg-primary-navy text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200']"
                @click.stop="size = s"
              >{{ s }}</button>
            </div>

            <!-- Add to bag -->
            <div class="px-4 mt-3">
              <button
                type="button"
                class="relative w-full h-9 rounded-xl bg-primary-navy text-white text-[11px] font-bold overflow-hidden"
                @click.stop="addToBag"
              >
                <Transition
                  mode="out-in"
                  enter-active-class="transition duration-300 ease-out"
                  enter-from-class="opacity-0 translate-y-3"
                  leave-active-class="transition duration-200 ease-in"
                  leave-to-class="opacity-0 -translate-y-3"
                >
                  <span :key="bagState" class="absolute inset-0 flex items-center justify-center gap-1.5">
                    <template v-if="bagState === 'idle'"><ShoppingBag class="w-3.5 h-3.5" /> Add to bag</template>
                    <template v-else-if="bagState === 'adding'"><span class="w-3 h-3 rounded-full border-2 border-white/30 border-t-white animate-spin"></span> Adding…</template>
                    <template v-else><Check class="w-3.5 h-3.5" /> Added</template>
                  </span>
                </Transition>
              </button>
            </div>

            <!-- Home indicator -->
            <div class="absolute bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-1.5 bg-gray-300 rounded-full"></div>
          </div>
          </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
