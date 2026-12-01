<script setup lang="ts">
import { UTimeline, UTimelineItem } from '@uilo/kit-timeline';
</script>

<template>
  <UTimeline>
    <UTimelineItem title="App created" time="09:12" variant="success">
      Enter the app name and description to finish the initial setup.
    </UTimelineItem>
    <UTimelineItem title="Submitted for review" time="10:45" variant="info">
      Reviews usually finish within one business day.
    </UTimelineItem>
    <UTimelineItem title="Published" time="14:20">
      The release is live in all regions.
    </UTimelineItem>
  </UTimeline>
</template>
