<script setup lang="ts">
import MaterialIcon from '../common/MaterialIcon.vue';
import UserAvatar from '../common/UserAvatar.vue';
import ThemeToggle from '../common/ThemeToggle.vue';

const profileImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCSCenqS0LMxviJ29pcUyesdnsxFqf-54PFtZ42IA9ZZnbzviHsklAr8M36IxLEgVfTgYYDhg9bFsgMmemQaKEtvwB4tRbSMom3mPQKeWPIRl49-fTsP2M1ksNYm8gGrujo2JFG3k4QTiXGRiSuvUVviv8ChUuurGrU1aanzzOfUcxOmfCq_FTZtIcwisIDYKsETS9GZkVW7scBd3eom0siZSudSbh_RZmw36RrOyr9z_JCmBMdylIaGFna7fmHwg62HICMWTEtvSU';

const actions = ['notifications', 'settings', 'help'];
</script>

<template>
  <header class="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b border-outline-variant bg-surface-container px-md shadow-sm">
    <div class="flex flex-1 items-center gap-md">
      <div class="group relative w-full max-w-xl">
        <MaterialIcon
          name="search"
          class="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant transition-colors group-focus-within:text-primary"
        />

        <input
          class="w-full rounded-lg border-none bg-surface-container-lowest py-2 pl-10 pr-4 text-body-md text-on-surface ring-1 ring-outline-variant transition-all focus:ring-2 focus:ring-secondary-container"
          placeholder="Search pull requests, repos, or jira tags..."
          type="text"
        />
      </div>
    </div>

    <div class="ml-md flex items-center gap-sm">
      <ThemeToggle />

      <button
        v-for="action in actions"
        :key="action"
        class="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-highest"
      >
        <MaterialIcon :name="action" />
      </button>

      <div class="mx-2 h-8 w-[1px] bg-outline-variant" />

      <div class="flex items-center gap-2 pl-2">
        <UserAvatar name="Alex Chen" :image-url="profileImage" size="md" bordered />

        <span class="hidden font-display text-body-md font-medium text-on-surface lg:block">
          Alex Chen
        </span>
      </div>
    </div>
  </header>
</template>
