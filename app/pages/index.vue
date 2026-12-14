<template>
  <div class="min-h-screen flex flex-col font-sans">
    <ScrollProgress />
    <MotionCursor />
    <Navbar />
    
    <main class="flex-grow">
      <HeroSection />
      <CapabilitiesStrip />
      <ServicesSection />
      <ProjectsSection />
      <ProcessSection />
      <TechnologiesSection />
      <CompanyStatement />
      <ContactCta />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
// Nuxt automatically imports components from the ~/components directory
</script>
