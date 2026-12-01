<script setup lang="ts">
import { UTimeline, UTimelineItem } from '@uilo/kit-timeline';
</script>

<template>
  <UTimeline>
    <UTimelineItem title="创建应用" time="09:12" variant="success">
      填写应用名称与简介，完成基础配置。
    </UTimelineItem>
    <UTimelineItem title="提交审核" time="10:45" variant="info">
      审核通常在 1 个工作日内完成。
    </UTimelineItem>
    <UTimelineItem title="发布上线" time="14:20"> 发布成功，版本已推送到所有地区。 </UTimelineItem>
  </UTimeline>
</template>
