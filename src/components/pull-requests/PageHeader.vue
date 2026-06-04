<script setup lang="ts">
import MaterialIcon from '../common/MaterialIcon.vue';
</script>

<template>
  <div class="flex flex-col justify-between gap-md md:flex-row md:items-end">
    <div>
      <h2 class="font-display text-headline-lg font-bold text-on-surface">
        Pull Requests
      </h2>

      <p class="mt-1 flex items-center gap-2 font-label-sm text-on-surface-variant">
        <MaterialIcon name="schedule" class="text-[16px]" />
        Last updated: Oct 24, 2023 at 14:45 GMT
      </p>
    </div>

    <div class="flex gap-2">
      <button class="rounded-lg border border-outline-variant px-4 py-2 font-display text-body-md text-on-surface transition-colors hover:bg-surface-container-highest">
        Export CSV
      </button>

      <button class="flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-highest px-4 py-2 font-display text-body-md text-on-surface">
        <MaterialIcon name="filter_list" class="text-sm" />
        Filters
      </button>
    </div>
  </div>
</template>
