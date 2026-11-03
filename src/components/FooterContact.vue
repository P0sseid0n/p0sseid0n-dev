<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import IconCheck from '~icons/material-symbols/check'
import IconContentCopy from '~icons/material-symbols/content-copy'
import IconMail from '~icons/material-symbols/mail'
import IconDownload from '~icons/material-symbols/download'
import IconGithub from '~icons/simple-icons/github'
import IconLinkedin from '~icons/simple-icons/linkedin'
import IconX from '~icons/simple-icons/x'
import AsciiTrident from './AsciiTrident.vue'

const year = new Date().getFullYear()

const EMAIL = 'matheuspossidoniom@outlook.com'
const COPIED_TIME = 2_000

const copied = ref(false)
let copiedTimeoutId: ReturnType<typeof setTimeout>

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL)
  } catch {
    // Sem acesso à área de transferência: o endereço continua na tela para copiar à mão
    return
  }
  copied.value = true
  clearTimeout(copiedTimeoutId)
  copiedTimeoutId = setTimeout(() => {
    copied.value = false
  }, COPIED_TIME)
}

onUnmounted(() => {
  clearTimeout(copiedTimeoutId)
})
</script>

<template>
  <footer
    class="w-full border-t border-card-border bg-background-deep pt-20 pb-12 mt-12"
    id="contato"
  >
    <div class="mx-auto max-w-240 px-4 flex flex-col items-center text-center">
      <p class="mb-3 font-mono text-xs text-accent">
        <span class="text-fg-subtle">~/</span>contato
      </p>
      <h2 class="text-3xl md:text-4xl font-bold tracking-tight text-fg mb-5 max-w-xl">
        Quer conversar sobre um projeto ou uma vaga?
      </h2>
      <p class="text-fg-muted max-w-md mb-10">
        Estou aberto a novas oportunidades e projetos. O jeito mais rápido de falar comigo é por
        e-mail.
      </p>

      <!-- w-full dá uma largura de referência ao max-w-full da barra: em telas estreitas o e-mail corta com reticências -->
      <div class="flex w-full flex-wrap justify-center gap-4">
        <div class="flex h-12 max-w-full min-w-0 rounded-lg border border-border-strong">
          <span
            class="min-w-0 select-all truncate self-center pl-3 font-mono text-xs text-fg-soft sm:pl-4 sm:text-sm"
            :title="EMAIL"
            >{{ EMAIL }}</span
          >
          <button
            class="flex w-11 shrink-0 items-center justify-center text-fg-muted transition-colors hover:text-accent cursor-pointer"
            type="button"
            aria-label="Copiar e-mail"
            @click="copyEmail"
          >
            <IconCheck v-if="copied" class="text-lg text-accent" />
            <IconContentCopy v-else class="text-lg" />
          </button>
          <!-- As margens negativas cobrem a borda da barra: o azul vai até a beirada -->
          <a
            class="-my-px -mr-px flex shrink-0 items-center gap-2 rounded-r-lg bg-accent px-3.5 font-semibold text-on-accent transition-[background-color,box-shadow] duration-200 hover:bg-accent-hover hover:shadow-glow sm:px-5"
            :href="`mailto:${EMAIL}`"
            aria-label="Enviar e-mail"
          >
            <IconMail class="text-lg" />
            <span class="hidden sm:inline">Enviar</span>
          </a>
          <span class="sr-only" aria-live="polite">{{ copied ? 'E-mail copiado' : '' }}</span>
        </div>
        <a
          class="inline-flex h-12 items-center gap-2 rounded-lg border border-border-strong text-fg-soft px-6 font-semibold transition-[border-color,color,transform] duration-200 hover:border-accent hover:text-accent active:scale-[0.98]"
          href="https://docs.google.com/document/d/1rLACVhPBc8_sdbDZ1i05ssPZ02NsAOq3yxJHEB-PdH4/export?format=pdf&tab=1"
          download
        >
          <IconDownload class="text-lg" />
          Baixar CV
        </a>
      </div>
      <div class="flex gap-4 mt-12">
        <a
          class="flex size-11 items-center justify-center rounded-lg text-fg-muted hover:text-accent hover:bg-card transition-colors"
          href="https://github.com/P0sseid0n"
          target="_blank"
          rel="me noopener"
        >
          <span class="sr-only">GitHub</span>
          <IconGithub class="size-6" />
        </a>
        <a
          class="flex size-11 items-center justify-center rounded-lg text-fg-muted hover:text-accent hover:bg-card transition-colors"
          href="https://www.linkedin.com/in/matheus-possidonio/"
          target="_blank"
          rel="me noopener"
        >
          <span class="sr-only">LinkedIn</span>
          <IconLinkedin class="size-6" />
        </a>
        <a
          class="flex size-11 items-center justify-center rounded-lg text-fg-muted hover:text-accent hover:bg-card transition-colors"
          href="https://x.com/notP0sseid0n"
          target="_blank"
          rel="me noopener"
        >
          <span class="sr-only">X (Twitter)</span>
          <IconX class="size-6" />
        </a>
      </div>
      <AsciiTrident class="mt-12 text-[0.5625rem] text-accent" />
      <div class="mt-6 text-xs text-fg-subtle font-mono">© {{ year }} P0sseid0n</div>
    </div>
  </footer>
</template>
