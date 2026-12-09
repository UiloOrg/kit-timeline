<script lang="ts">
/** 时间轴布局。
 * @en Timeline layout. */
export type TimelineMode = 'left' | 'right' | 'alternate';

/** 时间轴尺寸。
 * @en Timeline size. */
export type TimelineSize = 'sm' | 'md';

/** 时间轴属性。
 * @en Timeline props. */
export interface Props {
  /**
   * 节点与内容的排列方式。
   * @default 'left'
   * @en Node and content layout.
   */
  mode?: TimelineMode;
  /**
   * 是否倒序展示。
   * @default false
   * @en Whether to reverse the visual order.
   */
  reverse?: boolean;
  /**
   * 尺寸。
   * @default 'md'
   * @en Size.
   */
  size?: TimelineSize;
}

/** 时间轴插槽。
 * @en Timeline slots. */
export interface Slots {
  /** 时间轴条目。
   * @en Timeline items. */
  default: () => unknown;
}

/** 时间轴上下文。 */
export interface TimelineContext {
  size: ComputedRef<TimelineSize>;
}

/** 时间轴上下文注入键。 */
export const TIMELINE_KEY: InjectionKey<TimelineContext> = Symbol.for('uilo-timeline');
</script>

<script setup lang="ts">
import { useComponentSize, useComponentProps } from '@uilo/kit-config';
import { provide, type ComputedRef, type InjectionKey } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  mode: 'left',
  size: 'md',
  reverse: false,
});
const props = useComponentProps('UTimeline', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md'] as const, 'UTimeline');
defineSlots<Slots>();
provide(TIMELINE_KEY, { size: resolvedSize });
</script>

<template>
  <ol
    class="u-timeline"
    :class="[`u-timeline--${mode}`, `u-timeline--${resolvedSize}`, { 'is-reverse': reverse }]"
  >
    <slot />
  </ol>
</template>

<style scoped>
.u-timeline {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--uilo-font-sans);
}

.u-timeline.is-reverse {
  flex-direction: column-reverse;
}

.u-timeline--alternate {
  gap: 0;
}
</style>
