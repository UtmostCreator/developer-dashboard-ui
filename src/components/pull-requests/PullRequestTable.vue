<script setup lang="ts">
import type { PullRequest } from '../../types/pullRequest';
import PullRequestRow from './PullRequestRow.vue';

defineProps<{
  pullRequests: PullRequest[];
}>();

const columns = ['Repo', 'Status', 'Reference', 'Owner', 'Flow', 'Title'];
</script>

<template>
  <section class="glass-panel overflow-hidden rounded-xl shadow-2xl">
    <div class="overflow-x-auto">
      <table class="w-full border-collapse text-left">
        <thead class="border-b border-outline-variant bg-surface-container-high/50">
          <tr>
            <th
              v-for="column in columns"
              :key="column"
              class="px-md py-4 font-display text-label-sm font-bold uppercase tracking-wider text-on-surface-variant"
              :class="{ 'w-full': column === 'Title' }"
            >
              {{ column }}
            </th>
          </tr>
        </thead>

        <tbody class="divide-y divide-outline-variant/30">
          <PullRequestRow
            v-for="pullRequest in pullRequests"
            :key="pullRequest.id"
            :pull-request="pullRequest"
          />
        </tbody>
      </table>
    </div>
  </section>
</template>
