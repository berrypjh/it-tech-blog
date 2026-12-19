import type { DocReference } from '@it-tech-blog/ui';
import { same } from '@it-tech-blog/ui';

import { wcag22 } from '@/components/shared/wcag';

/** 16장 근거(React 문서, HTML 표준)를 공식 원문에서 확인한 날. */
const REACT_DOCS = {
  ko: 'React 공식 문서. 판 표시가 없는 문서 (2026-12-19 확인)',
  en: 'Official React documentation; the page carries no edition label (checked 2026-12-19)',
};

const HTML_STANDARD = {
  ko: 'HTML Living Standard. 2026-12-18 갱신본 (2026-12-19 확인)',
  en: 'HTML Living Standard; last updated 2026-12-18 (checked 2026-12-19)',
};

const react = (path: string, title: string): DocReference => ({
  href: `https://react.dev/${path}`,
  source: same('React'),
  title: same(title),
  note: REACT_DOCS,
});

const html = (path: string, title: string): DocReference => ({
  href: `https://html.spec.whatwg.org/multipage/${path}`,
  source: same('WHATWG'),
  title: same(title),
  note: HTML_STANDARD,
});

const next = (path: string, title: string, updated: string): DocReference => ({
  href: `https://nextjs.org/docs/${path}`,
  source: same('Next.js'),
  title: same(title),
  note: {
    ko: `Next.js 공식 문서. ${updated} 갱신본 (2026-12-19 확인)`,
    en: `Official Next.js documentation; last updated ${updated} (checked 2026-12-19)`,
  },
});

/** 설치된 Next와 같은 태그(v16.1.7)의 App Router 소스. 문서의 일반 설명과 구별해 인용한다. */
const nextSource = (file: string): DocReference => ({
  href: `https://github.com/vercel/next.js/blob/v16.1.7/packages/next/src/client/components/${file}`,
  source: same('Next.js'),
  title: same(`next.js v16.1.7 — ${file}`),
  note: {
    ko: '설치된 버전과 같은 태그의 구현. 다른 버전에서는 다를 수 있음 (2026-12-19 확인)',
    en: 'The implementation at the same tag as the installed version; other versions may differ (checked 2026-12-19)',
  },
});

const wcag = (anchor: string, title: string): DocReference => ({
  href: wcag22(anchor),
  source: same('W3C'),
  title: same(`WCAG 2.2 — ${title}`),
  note: { ko: '규범 근거 (2024-12-12)', en: 'The normative basis (2024-12-12)' },
});

/** 16장이 인용하는 공식 문서. 페이지마다 필요한 것만 골라 쓴다. */
export const SOURCES = {
  forwardRef: react('reference/react/forwardRef', 'forwardRef'),
  refs: react('learn/manipulating-the-dom-with-refs', 'Manipulating the DOM with Refs'),
  useId: react('reference/react/useId', 'useId'),
  hydrateRoot: react('reference/react-dom/client/hydrateRoot', 'hydrateRoot'),
  state: react('learn/preserving-and-resetting-state', 'Preserving and Resetting State'),
  useEffect: react('reference/react/useEffect', 'useEffect'),
  strictMode: react('reference/react/StrictMode', 'StrictMode'),
  createPortal: react('reference/react-dom/createPortal', 'createPortal'),
  button: html('form-elements.html#the-button-element', 'HTML — The button element'),
  implicitSubmission: html(
    'form-control-infrastructure.html#implicit-submission',
    'HTML — Implicit submission',
  ),
  dialog: html('interactive-elements.html#the-dialog-element', 'HTML — The dialog element'),
  suspense: react('reference/react/Suspense', 'Suspense'),
  useOptimistic: react('reference/react/useOptimistic', 'useOptimistic'),
  nextAccessibility: next('architecture/accessibility', 'Accessibility', '2024-11-06'),
  nextLinking: next(
    'app/getting-started/linking-and-navigating',
    'Linking and Navigating',
    '2026-11-17',
  ),
  nextLink: next('app/api-reference/components/link', 'Link Component', '2026-12-03'),
  nextLoading: next('app/api-reference/file-conventions/loading', 'loading.js', '2026-10-30'),
  nextServerClient: next(
    'app/getting-started/server-and-client-components',
    'Server and Client Components',
    '2026-11-25',
  ),
  nextMetadata: next(
    'app/api-reference/functions/generate-metadata',
    'generateMetadata',
    '2026-12-01',
  ),
  nextPageFile: next('app/api-reference/file-conventions/page', 'page.js', '2026-12-01'),
  announcerSource: nextSource('app-router-announcer.tsx'),
  layoutRouterSource: nextSource('layout-router.tsx'),
  pageTitled: wcag('page-titled', '2.4.2 Page Titled'),
  focusOrder: wcag('focus-order', '2.4.3 Focus Order'),
  onInput: wcag('on-input', '3.2.2 On Input'),
  statusMessages: wcag('status-messages', '4.1.3 Status Messages'),
};
