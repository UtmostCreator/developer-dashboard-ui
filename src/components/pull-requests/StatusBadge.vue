<script setup lang="ts">
import type { PullRequestStatus } from '../../types/pullRequest';

const props = defineProps<{
  status: PullRequestStatus;
}>();

// Text color per status. Light overrides use the darker -700 shades from the
// reference light design for stronger contrast on the pale surface.
const statusClasses: Record<PullRequestStatus, string> = {
  'NEEDS REVIEW': 'text-amber-500 light:text-orange-700',
  'CI FAILING': 'text-red-400 light:text-red-700',
  CONFLICT: 'text-red-400 light:text-red-700',
  STALE: 'text-outline-variant light:text-on-surface-variant',
  OPEN: 'text-secondary light:text-blue-700',
  APPROVED: 'text-tertiary light:text-green-700',
};

// Dot color + dark-only neon glow. The glow shadow is removed in light mode
// (replaced with a subtle ring) where it would otherwise smear on white.
const dotClasses: Record<PullRequestStatus, string> = {
  'NEEDS REVIEW': 'bg-amber-500 shadow-[0_0_8px_#f59e0b] light:shadow-none light:bg-orange-600',
  'CI FAILING': 'bg-red-500 shadow-[0_0_8px_#ef4444] light:shadow-none light:bg-red-600',
  CONFLICT: 'bg-red-500 shadow-[0_0_8px_#ef4444] light:shadow-none light:bg-red-600',
  STALE: 'bg-outline-variant',
  OPEN: 'bg-secondary shadow-[0_0_8px_#adc6ff] light:shadow-none light:bg-blue-600',
  APPROVED: 'bg-tertiary shadow-[0_0_8px_#4edea3] light:shadow-none light:bg-green-600',
};
</script>

<template>
  <span
    class="flex items-center gap-2 font-display text-body-md font-bold"
    :class="statusClasses[props.status]"
  >
    <span class="h-2 w-2 rounded-full" :class="dotClasses[props.status]" />

    {{ status }}
  </span>
</template>
