<script setup lang="ts">
import { pullRequests } from '../../data/pullRequests';
import PageHeader from './PageHeader.vue';
import PullRequestTable from './PullRequestTable.vue';
import UpdateLogCard from './UpdateLogCard.vue';
</script>

<template>
  <PageHeader />

  <PullRequestTable :pull-requests="pullRequests" />

  <UpdateLogCard />
</template>
