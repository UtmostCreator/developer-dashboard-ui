<template>
  <!-- Ambient glow. In light mode tertiary resolves to black, so the second
       blob is tinted with a soft blue/emerald instead to avoid a grey smudge. -->
  <div class="pointer-events-none fixed bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-secondary/5 blur-[120px] light:bg-secondary/10" />
  <div class="pointer-events-none fixed left-0 top-0 -z-10 h-64 w-64 rounded-full bg-tertiary/5 blur-[100px] light:bg-emerald-400/10" />
</template>
