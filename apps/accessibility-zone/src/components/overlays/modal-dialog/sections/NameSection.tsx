import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2 } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `<!-- 짧은 메시지: 이름과 설명을 모두 잇는다 -->
<dialog aria-labelledby="delete-title" aria-describedby="delete-text">
  <h2 id="delete-title">신청 삭제</h2>
  <p id="delete-text">김하늘 님의 신청을 삭제합니다. 되돌릴 수 없습니다.</p>
  …
</dialog>

<!-- 목록과 문단이 있는 긴 안내: 이름만 잇는다 -->
<dialog aria-labelledby="terms-title">
  <h2 id="terms-title" tabindex="-1" autofocus>참가 약관</h2>
  <h3>…</h3>
  <ul>…</ul>
</dialog>`,
  en: `<!-- A short message: connect both name and description -->
<dialog aria-labelledby="delete-title" aria-describedby="delete-text">
  <h2 id="delete-title">Delete application</h2>
  <p id="delete-text">This deletes Haneul Kim’s application. It cannot be undone.</p>
  …
</dialog>

<!-- Long guidance with lists and paragraphs: connect the name only -->
<dialog aria-labelledby="terms-title">
  <h2 id="terms-title" tabindex="-1" autofocus>Terms of participation</h2>
  <h3>…</h3>
  <ul>…</ul>
</dialog>`,
};

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        모달이 열리면 화면 낭독기는 대화상자의 이름을 먼저 알립니다. 이름은 창 안에 보이는 제목을{' '}
        <code>aria-labelledby</code>로 이어서 만듭니다. 보이는 글과 이름이 같아야 화면을 보는
        사용자와 듣는 사용자가 같은 창을 말할 수 있습니다(
        <PageLink locale={locale} id="labelledby-and-label" />
        ).
      </>
    ),
    description: (locale: Locale) => (
      <>
        <code>aria-describedby</code>로 이은 내용은 구조 없이 한 줄의 글처럼 전달됩니다. 그래서
        “되돌릴 수 없습니다” 같은 짧은 메시지에는 잇고, 제목 · 목록 · 여러 문단으로 된 긴 안내에는
        잇지 않습니다. 긴 안내는 사용자가 처음부터 직접 읽어 내려가게 합니다(
        <PageLink locale={locale} id="descriptions-and-errors" />
        ).
      </>
    ),
    label: '설명을 잇는 경우와 잇지 않는 경우',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        When a modal opens, a screen reader first conveys the name of the dialog. The name comes
        from the title visible in the window, connected with <code>aria-labelledby</code>. The
        visible text and the name have to match so that users who look and users who listen can talk
        about the same window (
        <PageLink locale={locale} id="labelledby-and-label" />
        ).
      </>
    ),
    description: (locale: Locale) => (
      <>
        Content connected with <code>aria-describedby</code> is conveyed like one line of text,
        without structure. So connect it for a short message like “It cannot be undone”, and not for
        long guidance made of headings, lists, and several paragraphs. Long guidance is left for the
        user to read down from the start (
        <PageLink locale={locale} id="descriptions-and-errors" />
        ).
      </>
    ),
    label: 'When to connect a description and when not to',
  },
};

export const NameSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.name.id}>
      <DocH2 {...toc.name} />
      <p>{c.intro(locale)}</p>
      <p>{c.description(locale)}</p>
      <CodeBlock label={c.label} code={code[locale]} tone="good" />
    </section>
  );
};
