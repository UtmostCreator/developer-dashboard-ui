<script setup lang="ts">
withDefaults(
  defineProps<{
    name: string;
    filled?: boolean;
    class?: string;
  }>(),
  {
    filled: false,
    class: '',
  },
);
</script>

<template>
  <span
    class="material-symbols-outlined"
    :class="$props.class"
    :style="{
      fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' 24`,
    }"
  >
    {{ name }}
  </span>
</template>
