<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'

/**
 * Летающая хрень. Включается на слайде фронтматтером:
 *   ---
 *   flying: beer
 *   ---
 * Ассетов не требует — обычные глифы, поэтому работает офлайн
 * и не зависит ни от какого CDN.
 */
const FLOCKS: Record<string, { glyph: string, n: number, size: [number, number] }> = {
  beer: { glyph: '🍺', n: 18, size: [34, 92] },
  dick: { glyph: '🍆', n: 16, size: [30, 78] },
  fire: { glyph: '🔥', n: 11, size: [26, 60] },
  cat: { glyph: '🐈', n: 10, size: [28, 62] },
  money: { glyph: '💸', n: 13, size: [28, 66] },
  baby: { glyph: '👶', n: 12, size: [28, 66] },
}

const { currentPage, total, currentFrontmatter, clicks } = useNav()

const flock = computed(() => {
  const { flying, flyingFrom = 0 } = currentFrontmatter.value ?? {}
  return clicks.value >= flyingFrom ? FLOCKS[flying] : null
})

/** Детерминированный псевдорандом: раскладка не прыгает на каждом кадре */
function rnd(i: number, salt: number) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453
  return x - Math.floor(x)
}

function styleFor(i: number) {
  const f = flock.value!
  const [lo, hi] = f.size
  return {
    'left': `${rnd(i, 1) * 96}%`,
    'fontSize': `${lo + rnd(i, 2) * (hi - lo)}px`,
    'animationDuration': `${3.4 + rnd(i, 3) * 4.2}s`,
    'animationDelay': `${-rnd(i, 4) * 7}s`,
    '--spin': `${(rnd(i, 5) - 0.5) * 900}deg`,
    '--drift': `${(rnd(i, 6) - 0.5) * 260}px`,
  }
}
</script>

<template>
  <div v-if="flock" class="flyers" aria-hidden="true">
    <span v-for="i in flock.n" :key="i" class="flyer" :style="styleFor(i)">{{ flock.glyph }}</span>
  </div>

  <div v-if="currentPage > 1" class="slidev-page-no">
    {{ currentPage }} / {{ total }}
  </div>
</template>

<style>
.flyers {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 3;
}

.flyer {
  position: absolute;
  top: 105%;
  line-height: 1;
  will-change: transform, opacity;
  animation-name: flyer-up;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

@keyframes flyer-up {
  0%   { transform: translate3d(0, 0, 0) rotate(0deg); opacity: 0; }
  8%   { opacity: 0.95; }
  88%  { opacity: 0.95; }
  100% { transform: translate3d(var(--drift), -900px, 0) rotate(var(--spin)); opacity: 0; }
}

/* Кому-то от такого физически плохо — уважаем настройку системы */
@media (prefers-reduced-motion: reduce) {
  .flyers { display: none; }
}
</style>
