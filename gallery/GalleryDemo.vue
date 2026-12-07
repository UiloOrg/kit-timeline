<script setup lang="ts">
import { UTimeline, UTimelineItem } from '@uilo/kit-timeline';
</script>

<template>
  <div class="gallery-demo">
    <UTimeline size="sm">
      <UTimelineItem title="创建" time="09:12" variant="success">完成</UTimelineItem>
      <UTimelineItem title="发布" time="14:20">上线</UTimelineItem>
    </UTimeline>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  width: calc(180 * var(--uilo-unit));
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
  box-shadow: var(--uilo-shadow-sm);
}

.gallery-demo :deep(.u-timeline-item__content) {
  padding-bottom: var(--uilo-space-3);
}
</style>
