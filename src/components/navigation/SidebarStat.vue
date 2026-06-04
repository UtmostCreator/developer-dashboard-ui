<script setup lang="ts">
defineProps<{
  label: string;
  value: number | string;
  accent?: 'primary' | 'tertiary';
}>();
</script>

<template>
  <div class="flex items-center justify-between rounded-lg bg-surface-container px-sm py-2">
    <span class="text-body-md text-on-surface-variant">
      {{ label }}
    </span>

    <span
      class="font-label-sm font-bold"
      :class="
        accent === 'tertiary'
          ? 'text-tertiary light:text-green-700'
          : 'text-primary'
      "
    >
      {{ value }}
    </span>
  </div>
</template>
