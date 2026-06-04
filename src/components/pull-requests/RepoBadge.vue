<script setup lang="ts">
import type { PullRequestRepo } from '../../types/pullRequest';

const props = defineProps<{
  repo: PullRequestRepo;
}>();

// Each entry carries dark-tuned colors plus light-theme overrides that match
// the reference light design's stronger bg-*-50 / text-*-700 / border-*-200 set.
const repoClasses: Record<PullRequestRepo, string> = {
  NUXT: 'border-blue-500/20 bg-blue-500/10 text-blue-400 light:border-blue-200 light:bg-blue-50 light:text-blue-700',
  API: 'border-blue-500/20 bg-blue-500/10 text-blue-400 light:border-blue-200 light:bg-blue-50 light:text-blue-700',
  CMS: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400 light:border-emerald-200 light:bg-emerald-50 light:text-emerald-700',
};
</script>

<template>
  <span
    class="rounded-full border px-2 py-1 font-label-sm text-xs font-bold"
    :class="repoClasses[props.repo]"
  >
    {{ repo }}
  </span>
</template>
