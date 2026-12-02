import type { Props as UTimelineProps, Slots as UTimelineSlots } from './UTimeline.vue';
import type { Props as UTimelineItemProps, Slots as UTimelineItemSlots } from './UTimelineItem.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UTimeline?: UiloComponentDefault<UTimelineProps, object, UTimelineSlots>;
    UTimelineItem?: UiloComponentDefault<UTimelineItemProps, object, UTimelineItemSlots>;
  }
}
