'use client';

import { type FormEvent, useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { Field, fieldClass } from '@/components/forms/shared/Field';
import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { buttonClass } from '@/components/react-rendering/shared/sessions';
import { controlClass } from '@/components/widgets/shared/styles';

import {
  altOf,
  type ErrorKey,
  type ImageUse,
  listOf,
  type Notice,
  sameNotice,
  validate,
} from '../model';

/** 미리 제공하는 작은 표지 이미지. 그림 파일의 색이라 토큰이 아니라 값으로 둔다. */
const SIGN =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'><rect width='96' height='96' rx='8' fill='%23155e75'/><text x='48' y='42' font-size='28' font-family='sans-serif' font-weight='700' text-anchor='middle' fill='white'>3F</text><path d='M24 66h44m-14-12 14 12-14 12' stroke='white' stroke-width='6' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>";

const content = {
  ko: {
    practice: '실습',
    instructions:
      '공지를 고쳐 미리보기로 확인하고 이 페이지 안에서 발행한 뒤, 다시 편집해 보세요. 빠진 칸이 있으면 그 칸으로 돌아가 고칩니다. 가상의 공지이고 어디에도 저장하거나 보내지 않습니다.',
    form: 'S17 공지 편집 (교육 예시)',
    initial: {
      title: 'S17 준비물 안내',
      items: '신분증\n노트북',
      use: 'informative',
      alt: '',
    } as Notice,
    title: '공지 제목',
    required: '필수',
    items: '준비물 (한 줄에 하나)',
    itemsHint: '줄마다 목록 항목 하나가 됩니다.',
    picture: '편집할 이미지: 3F라는 글자와 오른쪽 화살표가 그려진 표지',
    use: '이미지의 쓰임',
    informative: '정보를 전달함: 입구 위치를 이 이미지로 알림',
    decorative: '장식임: 입구 위치를 본문 문장으로 적음',
    alt: '대체 텍스트',
    altHint:
      '이미지를 볼 수 없는 사람이 대신 읽을 문장입니다. 길이가 아니라 같은 정보를 전하는지를 봅니다.',
    suggest: '설명 제안 넣기',
    suggestion: '행사장 입구는 3층 동쪽 문입니다.',
    decorativeNote:
      '장식으로 표시했습니다. 발행본의 이미지는 빈 대체 텍스트를 갖고, 입구 위치는 본문 문장으로 들어갑니다.',
    entrance: '입구는 3층 동쪽 문입니다.',
    errors: {
      title: '공지 제목을 적어 주세요.',
      items: '준비물을 한 줄 이상 적어 주세요.',
      alt: '정보를 전달하는 이미지에는 대체 텍스트가 필요합니다. 적거나, 쓰임을 장식으로 바꿔 주세요.',
    },
    preview: '미리보기',
    cancel: '변경 취소',
    previewTitle: '미리보기 (아직 발행 전)',
    back: '편집으로 돌아가기',
    publish: '이 페이지 안에서 발행',
    publishedTitle: '발행본 (이 페이지 안)',
    none: '아직 발행본이 없습니다.',
    count: (n: number) => `발행 횟수: ${n}`,
    published: (n: number) => `발행했습니다. ${n}번째 발행본입니다.`,
    reverted: '초안을 발행본으로 되돌렸습니다.',
    revertedInitial: '초안을 처음 상태로 되돌렸습니다.',
    draft: {
      none: '초안 상태: 아직 발행하지 않음',
      same: '초안 상태: 발행본과 같음',
      changed: '초안 상태: 발행본과 다름 (발행 전)',
    },
    observed: '페이지가 읽은 발행본의 DOM',
    heading: '제목 요소',
    listItems: '목록 항목 수',
    altAttr: '이미지의 alt 속성',
    altEmpty: 'alt="" (빈 값)',
    altMissing: 'alt 속성 없음',
    h1: '문서의 h1 수',
    absent: '발행본 없음',
    note: '이 값은 발행본의 DOM에서 읽었습니다. 화면 낭독기가 제목 · 목록 · 이미지를 어떻게 읽는지는 알려 주지 않습니다.',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Edit the notice, check it in the preview, publish it inside this page, then edit again. If a field is missing something, go back to that field and fix it. The notice is fictional and is not stored or sent anywhere.',
    form: 'Edit the S17 notice (teaching example)',
    initial: {
      title: 'What to bring to S17',
      items: 'Photo ID\nLaptop',
      use: 'informative',
      alt: '',
    } as Notice,
    title: 'Notice title',
    required: 'required',
    items: 'What to bring (one per line)',
    itemsHint: 'Each line becomes one list item.',
    picture: 'Image being edited: a sign with the text 3F and an arrow pointing right',
    use: 'How the image is used',
    informative: 'It conveys information: this image tells where the entrance is',
    decorative: 'It is decoration: the entrance is written as a sentence in the body',
    alt: 'Text alternative',
    altHint:
      'A sentence read in place of the image by someone who cannot see it. Judge it by whether it conveys the same information, not by its length.',
    suggest: 'Insert a suggested description',
    suggestion: 'The venue entrance is the east door on the third floor.',
    decorativeNote:
      'Marked as decoration. The published image gets an empty text alternative, and the entrance goes into the body as a sentence.',
    entrance: 'The entrance is the east door on the third floor.',
    errors: {
      title: 'Enter a notice title.',
      items: 'Enter at least one line of what to bring.',
      alt: 'An image that conveys information needs a text alternative. Write one, or change its use to decoration.',
    },
    preview: 'Preview',
    cancel: 'Discard changes',
    previewTitle: 'Preview (not published yet)',
    back: 'Back to editing',
    publish: 'Publish inside this page',
    publishedTitle: 'Published copy (inside this page)',
    none: 'Nothing is published yet.',
    count: (n: number) => `Times published: ${n}`,
    published: (n: number) => `Published. This is published copy number ${n}.`,
    reverted: 'The draft was put back to the published copy.',
    revertedInitial: 'The draft was put back to its initial state.',
    draft: {
      none: 'Draft state: not published yet',
      same: 'Draft state: same as the published copy',
      changed: 'Draft state: differs from the published copy (not published)',
    },
    observed: 'DOM of the published copy read by the page',
    heading: 'Heading element',
    listItems: 'List items',
    altAttr: 'The image’s alt attribute',
    altEmpty: 'alt="" (empty)',
    altMissing: 'no alt attribute',
    h1: 'h1 elements in the document',
    absent: 'no published copy',
    note: 'These values are read from the DOM of the published copy. They do not tell how a screen reader reads the heading, the list, or the image.',
  },
};

type Reading = { heading: string; items: number; alt: string | null | undefined; h1: number };

/** 초안이나 발행본을 실제 제목 · 목록 · 이미지로 그린다. 제목은 영역 제목(h3) 아래의 h4다. */
const NoticeView = ({ notice, entrance }: { notice: Notice; entrance: string }) => (
  <div className="flex flex-col gap-sm">
    <h4 className="font-semiBold text-text-default">{notice.title}</h4>
    <ul className="list-disc pl-xl">
      {listOf(notice.items).map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
    {notice.use === 'decorative' && <p>{entrance}</p>}
    <Image src={SIGN} alt={altOf(notice)} width={96} height={96} unoptimized />
  </div>
);

/**
 * 17.3 실습. 초안과 발행 스냅숏을 따로 두는 구조화 편집기다.
 * 미리보기와 발행 전에 빠진 칸을 검사하고, 빠졌으면 첫 칸으로 초점을 돌려보낸다.
 * 화면이 바뀌어 누른 버튼이 사라질 때만 초점을 옮긴다.
 */
export const NoticeEditorDemo = () => {
  const c = useLang(content);
  const id = useId();
  const publishedArea = useRef<HTMLElement>(null);
  const [draft, setDraft] = useState<Notice>(c.initial);
  const [published, setPublished] = useState<Notice | null>(null);
  const [count, setCount] = useState(0);
  const [previewing, setPreviewing] = useState(false);
  const [errors, setErrors] = useState<ErrorKey[]>([]);
  const [status, setStatus] = useState('');
  const [focus, setFocus] = useState<{ key: string; tick: number } | null>(null);
  const [reading, setReading] = useState<Reading | null>(null);

  useEffect(() => {
    if (focus) document.getElementById(`${id}-${focus.key}`)?.focus();
  }, [id, focus]);

  useEffect(() => {
    const area = publishedArea.current;
    const image = area?.querySelector('img');
    const heading = area?.querySelector('h4');
    setReading(
      published && area
        ? {
            heading: heading ? `${heading.tagName.toLowerCase()} “${heading.textContent}”` : '',
            items: area.querySelectorAll('li').length,
            alt: image?.getAttribute('alt'),
            h1: document.querySelectorAll('h1').length,
          }
        : null,
    );
  }, [published, count]);

  const moveFocus = (key: string) =>
    setFocus((previous) => ({ key, tick: (previous?.tick ?? 0) + 1 }));

  const edit = (patch: Partial<Notice>) => setDraft({ ...draft, ...patch });

  const openPreview = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(draft);
    setErrors(found);
    setStatus('');
    if (found.length > 0) {
      moveFocus(found[0]);
      return;
    }
    setPreviewing(true);
    moveFocus('preview-title');
  };

  const back = () => {
    setPreviewing(false);
    moveFocus('preview');
  };

  const publish = () => {
    setPublished(draft);
    setCount(count + 1);
    setPreviewing(false);
    setStatus(c.published(count + 1));
    moveFocus('published-title');
  };

  const cancel = () => {
    setDraft(published ?? c.initial);
    setErrors([]);
    setStatus(published ? c.reverted : c.revertedInitial);
  };

  const error = (key: ErrorKey) => (errors.includes(key) ? c.errors[key] : undefined);
  const draftState = !published ? 'none' : sameNotice(draft, published) ? 'same' : 'changed';
  const uses: [ImageUse, string][] = [
    ['informative', c.informative],
    ['decorative', c.decorative],
  ];

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div className="flex flex-col gap-lg text-xsm">
        {previewing ? (
          <section
            aria-labelledby={`${id}-preview-title`}
            className="flex flex-col gap-md rounded-sm border border-dashed border-stroke-light p-md"
          >
            <h3
              id={`${id}-preview-title`}
              tabIndex={-1}
              className="font-semiBold text-text-default"
            >
              {c.previewTitle}
            </h3>
            <NoticeView notice={draft} entrance={c.entrance} />
            <div className="flex flex-wrap gap-sm">
              <button type="button" className={cx(controlClass, buttonClass)} onClick={back}>
                {c.back}
              </button>
              <button type="button" className={cx(controlClass, buttonClass)} onClick={publish}>
                {c.publish}
              </button>
            </div>
          </section>
        ) : (
          <form
            noValidate
            aria-label={c.form}
            className="flex flex-col gap-md"
            onSubmit={openPreview}
          >
            <Field
              id={`${id}-title`}
              label={c.title}
              requiredText={c.required}
              required
              value={draft.title}
              error={error('title')}
              onChange={(event) => edit({ title: event.target.value })}
            />
            <div className="flex flex-col gap-xs">
              <label htmlFor={`${id}-items`}>
                {c.items}
                <span className="text-text-light"> ({c.required})</span>
              </label>
              <textarea
                id={`${id}-items`}
                rows={3}
                required
                className={fieldClass}
                aria-describedby={
                  error('items') ? `${id}-items-hint ${id}-items-error` : `${id}-items-hint`
                }
                aria-invalid={error('items') ? 'true' : undefined}
                value={draft.items}
                onChange={(event) => edit({ items: event.target.value })}
              />
              <p id={`${id}-items-hint`} className="text-xxsm text-text-light">
                {c.itemsHint}
              </p>
              {error('items') && (
                <p id={`${id}-items-error`} className="text-xxsm text-text-error">
                  {error('items')}
                </p>
              )}
            </div>
            <Image src={SIGN} alt={c.picture} width={96} height={96} unoptimized />
            <fieldset className="flex min-w-0 flex-col gap-xs rounded-sm border border-stroke-light p-md">
              <legend className="px-xs">{c.use}</legend>
              {uses.map(([value, label]) => (
                <label key={value} className="flex min-h-[2.75rem] items-center gap-sm">
                  <input
                    type="radio"
                    name={`${id}-use`}
                    className="h-5 w-5 shrink-0"
                    checked={draft.use === value}
                    onChange={() => edit({ use: value })}
                  />
                  {label}
                </label>
              ))}
            </fieldset>
            {draft.use === 'informative' ? (
              <div className="flex flex-col gap-sm">
                <Field
                  id={`${id}-alt`}
                  label={c.alt}
                  hint={c.altHint}
                  value={draft.alt}
                  error={error('alt')}
                  onChange={(event) => edit({ alt: event.target.value })}
                />
                <div>
                  <button
                    type="button"
                    className={cx(controlClass, buttonClass)}
                    onClick={() => edit({ alt: c.suggestion })}
                  >
                    {c.suggest}
                  </button>
                </div>
              </div>
            ) : (
              <p>{c.decorativeNote}</p>
            )}
            <div className="flex flex-wrap gap-sm">
              <button id={`${id}-preview`} type="submit" className={cx(controlClass, buttonClass)}>
                {c.preview}
              </button>
              <button type="button" className={cx(controlClass, buttonClass)} onClick={cancel}>
                {c.cancel}
              </button>
            </div>
            <p className="font-semiBold text-text-default">{c.draft[draftState]}</p>
          </form>
        )}
        <p role="status" className="min-h-[1.5rem] font-semiBold text-text-default">
          {status}
        </p>
        <section
          ref={publishedArea}
          aria-labelledby={`${id}-published-title`}
          className="flex flex-col gap-md rounded-sm border border-stroke-light p-md"
        >
          <h3
            id={`${id}-published-title`}
            tabIndex={-1}
            className="font-semiBold text-text-default"
          >
            {c.publishedTitle}
          </h3>
          {published ? (
            <>
              <NoticeView notice={published} entrance={c.entrance} />
              <p>{c.count(count)}</p>
            </>
          ) : (
            <p>{c.none}</p>
          )}
        </section>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.heading, reading ? reading.heading : c.absent],
          [c.listItems, reading ? reading.items : c.absent],
          [
            c.altAttr,
            !reading
              ? c.absent
              : reading.alt == null
                ? c.altMissing
                : reading.alt === ''
                  ? c.altEmpty
                  : `alt="${reading.alt}"`,
          ],
          [c.h1, reading ? reading.h1 : c.absent],
        ]}
      >
        <p className="mt-sm text-text-light">{c.note}</p>
      </ObservedPanel>
    </PracticeFrame>
  );
};
