import type { NavGroup } from '@it-tech-blog/ui';
import { commonSidebarStrings } from '@it-tech-blog/ui';

export const navData: Record<'ko' | 'en', NavGroup[]> = {
  ko: [
    {
      title: '시작하기',
      items: [{ id: 'intro', label: '01.1 웹 성능이란', type: 'link' }],
    },
  ],
  en: [
    {
      title: 'Getting Started',
      items: [{ id: 'intro', label: '01.1 What is web performance', type: 'link' }],
    },
  ],
};

export const sidebarStrings = {
  ko: {
    ...commonSidebarStrings.ko,
    title: 'Perf Lab',
    subtitle: '직접 재 보는 웹 성능 실험실',
  },
  en: {
    ...commonSidebarStrings.en,
    title: 'Perf Lab',
    subtitle: 'A hands-on web performance lab',
  },
};
