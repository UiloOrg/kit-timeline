<script lang="ts">
/** 时间轴节点语义。
 * @en Timeline node semantic. */
export type TimelineVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';

/** 时间轴条目属性。
 * @en Timeline item props. */
export interface Props {
  /** 标题。
   * @en Title. */
  title?: string;
  /** 时间文本。
   * @en Time text. */
  time?: string;
  /**
   * 节点语义颜色。
   * @default 'default'
   * @en Node semantic color.
   */
  variant?: TimelineVariant;
}

/** 时间轴条目插槽。
 * @en Timeline item slots. */
export interface Slots {
  /** 正文内容。
   * @en Body content. */
  default: () => unknown;
  /** 自定义标题。
   * @en Custom title. */
  title: () => unknown;
  /** 自定义时间。
   * @en Custom time. */
  time: () => unknown;
  /** 自定义节点。
   * @en Custom node. */
  dot: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { inject } from 'vue';

import { TIMELINE_KEY } from './UTimeline.vue';

const rawProps = withDefaults(defineProps<Props>(), {
  title: '',
  time: '',
  variant: 'default',
});
const props = useComponentProps('UTimelineItem', rawProps);
defineSlots<Slots>();

const size = inject(TIMELINE_KEY, null)?.size;
</script>

<template>
  <li
    class="u-timeline-item"
    :class="[`u-timeline-item--${props.variant}`, size ? `u-timeline-item--${size}` : undefined]"
  >
    <div class="u-timeline-item__axis">
      <span class="u-timeline-item__dot">
        <slot name="dot" />
      </span>
    </div>
    <div class="u-timeline-item__content">
      <div v-if="props.time || $slots.time" class="u-timeline-item__time">
        <slot name="time">{{ props.time }}</slot>
      </div>
      <div v-if="title || $slots.title" class="u-timeline-item__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="$slots.default" class="u-timeline-item__body"><slot /></div>
    </div>
  </li>
</template>

<style scoped>
.u-timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--uilo-space-3);
}

.u-timeline-item__axis {
  position: relative;
  display: flex;
  justify-content: center;
  width: var(--uilo-size-12);
}

.u-timeline-item__dot {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-10);
  height: var(--uilo-size-10);
  margin-top: var(--uilo-size-4);
  background: var(--uilo-color-border-strong);
  border-radius: var(--uilo-radius-full);
}

.u-timeline-item--success .u-timeline-item__dot {
  background: var(--uilo-color-state-success);
}

.u-timeline-item--warning .u-timeline-item__dot {
  background: var(--uilo-color-state-warning);
}

.u-timeline-item--danger .u-timeline-item__dot {
  background: var(--uilo-color-state-danger);
}

.u-timeline-item--info .u-timeline-item__dot {
  background: var(--uilo-color-state-info);
}

.u-timeline-item__axis::after {
  position: absolute;
  top: var(--uilo-size-16);
  bottom: calc(var(--uilo-space-4) * -1);
  left: 50%;
  width: var(--uilo-size-1);
  background: var(--uilo-color-border-subtle);
  content: '';
  transform: translateX(-50%);
}

.u-timeline-item:last-child :where(.u-timeline-item__axis)::after {
  display: none;
}

.u-timeline-item__content {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  min-width: 0;
  padding-bottom: var(--uilo-space-4);
}

.u-timeline-item:last-child .u-timeline-item__content {
  padding-bottom: 0;
}

.u-timeline-item__time {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.u-timeline-item__title {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.u-timeline-item__body {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-normal);
}

.u-timeline-item--sm .u-timeline-item__time,
.u-timeline-item--sm .u-timeline-item__body {
  font-size: var(--uilo-font-size-12);
}

.u-timeline--right .u-timeline-item {
  grid-template-columns: minmax(0, 1fr) auto;
}

.u-timeline--right .u-timeline-item__axis {
  order: 2;
}

.u-timeline--right .u-timeline-item__content {
  order: 1;
  text-align: end;
}

.u-timeline--alternate .u-timeline-item {
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  gap: var(--uilo-space-4);
}

.u-timeline--alternate .u-timeline-item__axis {
  grid-column: 2;
  grid-row: 1;
}

.u-timeline--alternate .u-timeline-item__content {
  grid-column: 1;
  grid-row: 1;
  align-items: flex-end;
  text-align: end;
}

.u-timeline--alternate :where(.u-timeline-item:nth-child(even)) .u-timeline-item__content {
  grid-column: 3;
  align-items: flex-start;
  text-align: start;
}

@media (width <= 640px) {
  .u-timeline--alternate .u-timeline-item {
    grid-template-columns: auto minmax(0, 1fr);
    gap: var(--uilo-space-3);
  }

  .u-timeline--alternate .u-timeline-item__axis,
  .u-timeline--alternate :where(.u-timeline-item:nth-child(even)) .u-timeline-item__axis {
    grid-column: 1;
    grid-row: 1;
  }

  .u-timeline--alternate .u-timeline-item__content,
  .u-timeline--alternate :where(.u-timeline-item:nth-child(even)) .u-timeline-item__content {
    grid-column: 2;
    grid-row: 1;
    align-items: flex-start;
    text-align: start;
  }
}
</style>
