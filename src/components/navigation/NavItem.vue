<script setup lang="ts">
import MaterialIcon from '../common/MaterialIcon.vue';

defineProps<{
  label: string;
  icon: string;
  active?: boolean;
  href?: string;
}>();
</script>

<template>
  <a
    :href="href ?? '#'"
    class="group flex items-center gap-sm rounded-lg px-sm py-xs transition-all duration-200"
    :class="
      active
        ? 'transform bg-secondary-container text-on-secondary-container transition-transform active:scale-95'
        : 'text-on-surface-variant hover:bg-surface-container-highest'
    "
  >
    <MaterialIcon
      :name="icon"
      :filled="active"
      :class="active ? '' : 'group-hover:text-primary'"
    />

    <span class="font-display text-body-md" :class="{ 'font-medium': active }">
      {{ label }}
    </span>
  </a>
</template>
