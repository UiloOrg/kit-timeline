<script setup lang="ts">
import { UTimeline, UTimelineItem } from '@uilo/kit-timeline';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">交替布局</h3>
      <UTimeline mode="alternate">
        <UTimelineItem title="需求评审" time="11-24" variant="success">
          确认范围与验收标准。
        </UTimelineItem>
        <UTimelineItem title="开发完成" time="11-27" variant="info">
          核心流程与测试用例完成。
        </UTimelineItem>
        <UTimelineItem title="发布" time="11-28" variant="warning">
          灰度 10% 后全量。
        </UTimelineItem>
      </UTimeline>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">倒序与语义颜色</h3>
      <UTimeline reverse size="sm">
        <UTimelineItem title="成功" time="第 1 天" variant="success">成功节点</UTimelineItem>
        <UTimelineItem title="警告" time="第 2 天" variant="warning">警告节点</UTimelineItem>
        <UTimelineItem title="错误" time="第 3 天" variant="danger">错误节点</UTimelineItem>
        <UTimelineItem title="默认" time="第 4 天">默认节点</UTimelineItem>
      </UTimeline>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">右侧布局与自定义节点</h3>
      <UTimeline mode="right">
        <UTimelineItem title="自定义节点" time="刚刚">
          <template #dot>
            <span class="custom-dot" />
          </template>
          节点可以替换为任意图形。
        </UTimelineItem>
        <UTimelineItem title="默认节点">右侧布局把内容放在左侧。</UTimelineItem>
      </UTimeline>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  flex: 1 1 var(--uilo-size-280);
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.custom-dot {
  width: var(--uilo-size-12);
  height: var(--uilo-size-12);
  background: var(--uilo-color-action-primary);
  border: var(--uilo-size-2) solid var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-full);
}
</style>
