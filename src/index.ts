import './components-default';

export { default as UTimeline, TIMELINE_KEY } from './UTimeline.vue';
export { default as UTimelineItem } from './UTimelineItem.vue';
export type {
  Props as TimelineProps,
  Slots as TimelineSlots,
  TimelineContext,
  TimelineMode,
  TimelineSize,
} from './UTimeline.vue';
export type {
  Props as TimelineItemProps,
  Slots as TimelineItemSlots,
  TimelineVariant,
} from './UTimelineItem.vue';
