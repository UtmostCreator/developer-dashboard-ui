<script setup lang="ts">
import type { PullRequest } from '../../types/pullRequest';
import UserAvatar from '../common/UserAvatar.vue';
import RepoBadge from './RepoBadge.vue';
import StatusBadge from './StatusBadge.vue';

defineProps<{
  pullRequest: PullRequest;
}>();
</script>

<template>
  <tr class="group transition-all duration-200 hover:translate-x-1 hover:bg-white/[0.03] light:hover:bg-surface-container-low">
    <td class="whitespace-nowrap px-md py-4">
      <RepoBadge :repo="pullRequest.repo" />
    </td>

    <td class="whitespace-nowrap px-md py-4">
      <StatusBadge :status="pullRequest.status" />
    </td>

    <td class="whitespace-nowrap px-md py-4 font-label-sm text-on-surface-variant">
      {{ pullRequest.reference }}
    </td>

    <td class="whitespace-nowrap px-md py-4">
      <div class="flex items-center gap-2">
        <UserAvatar
          :name="pullRequest.owner.initials"
          :image-url="pullRequest.owner.avatarUrl"
        />

        <span class="text-body-md text-on-surface">
          {{ pullRequest.owner.username }}
        </span>
      </div>
    </td>

    <td class="whitespace-nowrap px-md py-4 font-label-sm text-xs text-on-surface-variant">
      {{ pullRequest.flow }}
    </td>

    <td class="px-md py-4 font-display text-body-md font-medium text-on-surface">
      {{ pullRequest.title }}
    </td>
  </tr>
</template>
