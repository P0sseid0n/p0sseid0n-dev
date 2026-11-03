<script setup lang="ts">
import { TRIDENT } from '@/utils/ascii'

// Os dois padrões têm 16 caracteres: é o quanto .wave anda a cada volta, para a emenda não aparecer
const WAVE_FRONT = '~~^~~~~~~~^~~~~~'.repeat(5)
const WAVE_BACK = '~~~~ ~~~~~~~ ~~~'.repeat(5)
</script>

<template>
  <!-- Tamanho e cor vêm do text-* de quem usa: tudo aqui é medido em caracteres -->
  <div class="flex w-full flex-col items-center font-mono leading-tight" aria-hidden="true">
    <span class="ascii" :data-text="TRIDENT"></span>
    <div class="waves w-[54ch] max-w-full overflow-hidden">
      <span class="ascii wave" :data-text="WAVE_FRONT"></span>
      <span class="ascii wave wave-back opacity-50" :data-text="WAVE_BACK"></span>
    </div>
  </div>
</template>

<style scoped>
/*
 * O desenho fica em ::before para não entrar no texto da página: no HTML gerado (que
 * buscadores e IAs leem), na busca do navegador e em quem seleciona e copia o conteúdo.
 */
.ascii {
  display: block;
  width: max-content;
  text-align: left;
}

.ascii::before {
  content: attr(data-text);
  white-space: pre;
}

.waves {
  mask-image: linear-gradient(to right, transparent, black 25%, black 75%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 25%, black 75%, transparent);
}

/* Anda de caractere em caractere, como num terminal */
.wave {
  animation: wave-drift 12s steps(16) infinite;
}

.wave-back {
  animation-duration: 18s;
  animation-direction: reverse;
}

@keyframes wave-drift {
  to {
    transform: translateX(-16ch);
  }
}
</style>
