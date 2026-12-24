import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UTimeline',
      slug: 'timeline',
      siteId: 'kit',
      sitePath: 'components/timeline',
      category: { 'zh-CN': '数据', 'en-US': 'Data' },
      examplesOrder: ['BasicDemo', 'FeaturesDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
