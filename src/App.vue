<script setup lang="ts">
import { onMounted } from 'vue'
import { useHead } from '@unhead/vue'
import fontLatin from '@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2?url'
import { logSignature } from './utils/ascii'
import TopBar from './components/TopBar.vue'
import MainSection from './components/MainSection.vue'
import AboutSection from './components/AboutSection.vue'
import TechSection from './components/TechSection.vue'
import ProjectSection from './components/ProjectSection.vue'
import FooterContact from './components/FooterContact.vue'

useHead({
  // Sem isso o vite-ssg gera o HTML com lang="en"
  htmlAttrs: { lang: 'pt-BR' },
  // Baixa a fonte junto com o CSS, em vez de só depois de o CSS ser lido
  link: [{ rel: 'preload', href: fontLatin, as: 'font', type: 'font/woff2', crossorigin: '' }],
})

onMounted(logSignature)
</script>

<template>
  <div class="grain relative flex h-auto min-h-dvh w-full flex-col bg-background overflow-x-clip">
    <TopBar />

    <main id="conteudo" tabindex="-1" class="outline-none">
      <MainSection />
      <AboutSection />
      <TechSection />
      <ProjectSection />
    </main>
    <FooterContact />
  </div>
</template>
