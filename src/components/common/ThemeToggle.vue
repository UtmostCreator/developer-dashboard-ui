<script setup lang="ts">
import { computed } from 'vue';
import MaterialIcon from './MaterialIcon.vue';
import { useTheme } from '../../composables/useTheme';

const { theme, toggleTheme } = useTheme();

const isDark = computed(() => theme.value === 'dark');
const label = computed(() =>
  isDark.value ? 'Switch to light theme' : 'Switch to dark theme',
);
</script>

<template>
  <button
    type="button"
    :aria-label="label"
    :title="label"
    class="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-highest hover:text-primary"
    @click="toggleTheme"
  >
    <MaterialIcon :name="isDark ? 'light_mode' : 'dark_mode'" />
  </button>
</template>
