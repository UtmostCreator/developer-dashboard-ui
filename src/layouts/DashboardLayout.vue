<script setup lang="ts">
import SideNavBar from '../components/navigation/SideNavBar.vue';
import TopNavBar from '../components/navigation/TopNavBar.vue';
import AtmosphereBackground from '../components/common/AtmosphereBackground.vue';
</script>

<template>
  <div class="flex min-h-screen bg-background text-on-surface">
    <SideNavBar />

    <div class="ml-[280px] flex flex-1 flex-col">
      <TopNavBar />

      <main class="flex-1 space-y-md p-md lg:p-lg">
        <slot />
      </main>
    </div>

    <AtmosphereBackground />
  </div>
</template>
