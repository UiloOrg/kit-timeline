import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';

import { UTimeline, UTimelineItem } from '../src';

const createTimeline = (props: Record<string, unknown> = {}) =>
  mount(UTimeline, {
    props,
    slots: {
      default: () => [
        h(
          UTimelineItem,
          { title: '创建', time: '09:12', variant: 'success' },
          { default: () => '完成' },
        ),
        h(UTimelineItem, { title: '发布', time: '14:20' }, { default: () => '上线' }),
      ],
    },
  });

describe('UTimeline', () => {
  it('使用 ol/li 语义并渲染标题、时间与正文', () => {
    const wrapper = createTimeline();
    expect(wrapper.find('ol.u-timeline').exists()).toBe(true);
    expect(wrapper.findAll('li.u-timeline-item')).toHaveLength(2);
    expect(wrapper.text()).toContain('创建');
    expect(wrapper.text()).toContain('09:12');
    expect(wrapper.text()).toContain('完成');
  });

  it('支持语义节点颜色', () => {
    const wrapper = createTimeline();
    expect(wrapper.findAll('.u-timeline-item')[0].classes()).toContain('u-timeline-item--success');
    expect(wrapper.findAll('.u-timeline-item')[1].classes()).toContain('u-timeline-item--default');
  });

  it('支持左右、交替与倒序布局', () => {
    const right = createTimeline({ mode: 'right' });
    expect(right.classes()).toContain('u-timeline--right');
    const alternate = createTimeline({ mode: 'alternate' });
    expect(alternate.classes()).toContain('u-timeline--alternate');
    const reverse = createTimeline({ reverse: true });
    expect(reverse.classes()).toContain('is-reverse');
  });

  it('支持小尺寸', () => {
    const wrapper = createTimeline({ size: 'sm' });
    expect(wrapper.classes()).toContain('u-timeline--sm');
    expect(wrapper.find('.u-timeline-item').classes()).toContain('u-timeline-item--sm');
  });

  it('条目可独立渲染并省略空区块', () => {
    const wrapper = mount(UTimelineItem, { props: { variant: 'danger' } });
    expect(wrapper.classes()).toContain('u-timeline-item--danger');
    expect(wrapper.classes()).not.toContain('u-timeline-item--md');
    expect(wrapper.find('.u-timeline-item__time').exists()).toBe(false);
    expect(wrapper.find('.u-timeline-item__title').exists()).toBe(false);
    expect(wrapper.find('.u-timeline-item__body').exists()).toBe(false);
  });

  it('支持自定义节点、标题与时间插槽', () => {
    const wrapper = mount(UTimeline, {
      slots: {
        default: () =>
          h(
            UTimelineItem,
            {},
            {
              dot: () => h('span', { 'data-test': 'dot' }),
              title: () => h('span', { 'data-test': 'title' }, '自定义标题'),
              time: () => h('span', { 'data-test': 'time' }, '刚刚'),
              default: () => h('p', { 'data-test': 'body' }, '正文'),
            },
          ),
      },
    });
    expect(wrapper.find('[data-test="dot"]').exists()).toBe(true);
    expect(wrapper.find('[data-test="title"]').text()).toBe('自定义标题');
    expect(wrapper.find('[data-test="time"]').text()).toBe('刚刚');
    expect(wrapper.find('[data-test="body"]').text()).toBe('正文');
  });
});
