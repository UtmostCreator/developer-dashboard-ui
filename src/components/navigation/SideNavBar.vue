<script setup lang="ts">
import MaterialIcon from '../common/MaterialIcon.vue';
import NavItem from './NavItem.vue';
import SidebarStat from './SidebarStat.vue';

const primaryNav = [
  { label: 'Summary', icon: 'dashboard' },
  { label: 'Pull Requests', icon: 'fit_page_height', active: true },
];

const footerNav = [
  { label: 'Documentation', icon: 'menu_book' },
  { label: 'Support', icon: 'contact_support' },
];

const stats = [
  { label: 'Total PRs', value: 42, accent: 'primary' },
  { label: 'Mine', value: 12, accent: 'primary' },
  { label: 'Approved', value: 28, accent: 'tertiary' },
] as const;
</script>

<template>
  <aside class="fixed left-0 top-0 z-50 flex h-screen w-[280px] flex-col gap-md overflow-y-auto border-r border-outline-variant bg-surface-container-low p-md">
    <div class="mb-lg flex items-center gap-sm">
      <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary-container">
        <MaterialIcon name="hub" filled class="text-on-secondary-container" />
      </div>

      <div>
        <h1 class="font-display text-headline-md font-bold leading-none text-primary">
          Nexus Ultra
        </h1>
        <p class="mt-1 font-display text-label-sm uppercase tracking-wider text-on-surface-variant">
          Developer Portal
        </p>
      </div>
    </div>

    <nav class="flex flex-col gap-1">
      <NavItem
        v-for="item in primaryNav"
        :key="item.label"
        :label="item.label"
        :icon="item.icon"
        :active="item.active"
      />
    </nav>

    <div class="mt-lg">
      <p class="mb-xs px-sm font-display text-label-sm uppercase text-on-surface-variant">
        Stats Overview
      </p>

      <div class="flex flex-col gap-2">
        <SidebarStat
          v-for="stat in stats"
          :key="stat.label"
          :label="stat.label"
          :value="stat.value"
          :accent="stat.accent"
        />
      </div>
    </div>

    <button class="mt-lg flex w-full items-center justify-center gap-sm rounded-lg bg-secondary-container py-3 font-display text-body-md font-bold text-on-secondary-container shadow-lg shadow-secondary-container/20 transition-all hover:opacity-90 active:scale-[0.98]">
      <MaterialIcon name="add_circle" />
      New Pull Request
    </button>

    <div class="mt-auto flex flex-col gap-1 border-t border-outline-variant pt-md">
      <NavItem
        v-for="item in footerNav"
        :key="item.label"
        :label="item.label"
        :icon="item.icon"
      />
    </div>
  </aside>
</template>
