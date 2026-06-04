<script setup lang="ts">
withDefaults(
  defineProps<{
    name: string;
    imageUrl?: string;
    size?: 'sm' | 'md';
    bordered?: boolean;
  }>(),
  {
    size: 'sm',
    bordered: false,
  },
);

const sizeClasses = {
  sm: 'h-6 w-6 text-[10px]',
  md: 'h-8 w-8 text-xs',
};
</script>

<template>
  <img
    v-if="imageUrl"
    :src="imageUrl"
    :alt="name"
    class="rounded-full object-cover"
    :class="[sizeClasses[size ?? 'sm'], bordered ? 'border border-outline-variant' : '']"
  />

  <div
    v-else
    class="flex items-center justify-center rounded-full bg-surface-container-highest"
    :class="sizeClasses[size ?? 'sm']"
  >
    {{ name }}
  </div>
</template>
