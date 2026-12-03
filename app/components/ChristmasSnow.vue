<template>
  <!-- Rendered on every page but only shown in the Christmas season (see app/utils/season.ts), and
       never to people who ask for reduced motion: falling snow is decoration, not content. -->
  <div
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-30 hidden overflow-hidden motion-safe:christmas:block"
  >
    <span
      v-for="(flake, index) in flakes"
      :key="index"
      class="absolute -top-4 block animate-snowfall"
      :style="flake.fall"
    >
      <span
        class="block animate-sway rounded-full bg-night-300 dark:bg-white"
        :style="flake.body"
      ></span>
    </span>
  </div>
</template>

<script setup lang="ts">
// A fixed seed keeps the flakes identical on the server and in the browser, so hydration matches.
function random(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const flakes = Array.from({ length: 42 }, (_, index) => {
  const size = 3 + random(index + 1) * 5;
  const duration = 11 + random(index + 101) * 13;
  return {
    fall: {
      left: `${(random(index + 201) * 100).toFixed(2)}%`,
      animationDuration: `${duration.toFixed(1)}s`,
      // A negative delay starts each flake mid-fall, so the sky is already full on load.
      animationDelay: `${(-random(index + 301) * duration).toFixed(1)}s`
    },
    body: {
      width: `${size.toFixed(1)}px`,
      height: `${size.toFixed(1)}px`,
      opacity: (0.35 + random(index + 401) * 0.5).toFixed(2),
      animationDuration: `${(3 + random(index + 501) * 3).toFixed(1)}s`,
      animationDelay: `${(-random(index + 601) * 6).toFixed(1)}s`
    }
  };
});
</script>
