'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

const PAGE = 3;

const content = {
  ko: {
    practice: '실습',
    instructions:
      '글 사이를 Page Down · Page Up이나 “이전 글” · “다음 글” 버튼으로 옮기세요. “글 더 보기”를 누르고 가상 서버에서 성공 · 실패 응답을 보내거나 요청을 취소해 봅니다. Ctrl+End는 글 목록 다음으로, Ctrl+Home은 글 목록 앞으로 갑니다. 가상의 글이고 아무것도 저장하지 않습니다.',
    skip: '글 목록 다음 본문으로 건너뛰기',
    label: '행사 운영 소식 (교육 예시)',
    posts: [
      ['한강홀 좌석 배치 변경', '무대 앞 두 줄을 휠체어 이용자 자리로 바꿉니다.'],
      ['남산홀 엘리베이터 점검', '점검하는 동안 경사로 출입구를 이용해 주세요.'],
      ['해운대홀 자막 화면 추가', '무대 왼쪽에 실시간 자막 화면을 한 대 더 둡니다.'],
      ['광안홀 수어 통역 일정', '오후 회차에 수어 통역이 함께합니다.'],
      ['한라홀 입장 시간 안내', '시작 30분 전부터 입장할 수 있습니다.'],
      ['오름홀 조용한 휴게실', '2층에 조명을 낮춘 휴게실을 엽니다.'],
      ['점자 안내문 배포', '안내 데스크에서 점자 안내문을 받을 수 있습니다.'],
      ['보조견 동반 안내', '모든 행사장에 보조견과 함께 들어올 수 있습니다.'],
      ['행사 뒤 설문', '행사가 끝나면 접근성 설문을 보내 드립니다.'],
    ],
    previous: '이전 글',
    next: '다음 글',
    more: '글 더 보기',
    retry: '다시 시도',
    noMore: '더 볼 글이 없습니다',
    cancel: '요청 취소',
    after: '글 목록 다음 본문입니다. 여기서부터는 소식이 아닌 다른 내용이 이어집니다.',
    server: '가상 서버: 글 더 보기 요청',
    success: '성공 응답',
    failure: '실패 응답',
    status: {
      idle: '',
      loading: '글을 더 가져오는 중',
      loaded: (count: number) => `글 ${count}개를 더 가져왔습니다.`,
      end: (total: number) => `마지막 글까지 가져왔습니다. 모두 ${total}개입니다.`,
      error: '글을 더 가져오지 못했습니다. 다시 시도할 수 있습니다.',
      canceled: '요청을 취소했습니다.',
    },
    observed: '페이지가 읽은 DOM과 상태',
    articles: '문서에 있는 article의 수',
    setSize: '첫 article의 aria-setsize',
    lastPosition: '마지막 article의 aria-posinset',
    busy: 'feed의 aria-busy',
    current: '현재 글 (상태)',
    focus: 'document.activeElement',
    position: (n: number) => `${n}번째`,
    none: '없음',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Move among articles with Page Down and Page Up or the “Previous article” and “Next article” buttons. Press “Load more articles” and, in the simulated server, send a success or failure response or cancel the request. Ctrl+End goes past the list of articles and Ctrl+Home goes before it. The articles are fictional and nothing is stored.',
    skip: 'Skip to the content after the list of articles',
    label: 'Event operations news (teaching example)',
    posts: [
      ['Seating change at Hangang Hall', 'The two front rows become wheelchair spaces.'],
      ['Elevator inspection at Namsan Hall', 'Please use the ramp entrance during the inspection.'],
      [
        'More caption screens at Haeundae Hall',
        'One more live caption screen goes left of the stage.',
      ],
      [
        'Sign language schedule at Gwangan Hall',
        'Afternoon sessions have sign language interpreting.',
      ],
      ['Entry time at Halla Hall', 'Doors open 30 minutes before the start.'],
      ['Quiet room at Oreum Hall', 'A dimly lit quiet room opens on the second floor.'],
      ['Braille guides', 'Braille guides are available at the help desk.'],
      ['Assistance dogs', 'Assistance dogs are welcome in every venue.'],
      ['Survey after the event', 'An accessibility survey will be sent after the event.'],
    ],
    previous: 'Previous article',
    next: 'Next article',
    more: 'Load more articles',
    retry: 'Try again',
    noMore: 'No more articles',
    cancel: 'Cancel request',
    after:
      'This is the content after the list of articles. Something other than news continues here.',
    server: 'Simulated server: load-more request',
    success: 'Success response',
    failure: 'Failure response',
    status: {
      idle: '',
      loading: 'Loading more articles',
      loaded: (count: number) => `Loaded ${count} more articles.`,
      end: (total: number) => `Loaded through the last article. ${total} in all.`,
      error: 'Could not load more articles. You can try again.',
      canceled: 'Request canceled.',
    },
    observed: 'DOM and state the page read',
    articles: 'article elements in the document',
    setSize: 'aria-setsize of the first article',
    lastPosition: 'aria-posinset of the last article',
    busy: 'aria-busy of the feed',
    current: 'Current article (state)',
    focus: 'document.activeElement',
    position: (n: number) => `Article ${n}`,
    none: 'None',
  },
};

type Phase = 'idle' | 'loading' | 'loaded' | 'end' | 'error' | 'canceled';
type Read = { articles: number; setSize: string; lastPosition: string; busy: string };

/**
 * 글을 이어 읽는 작은 feed. 자동으로 더 가져오지 않고 "글 더 보기" 버튼으로만 가져온다.
 * 전체 개수는 마지막 글을 받기 전까지 모르므로 aria-setsize는 -1이다.
 * 가져오기가 끝나거나 실패하거나 취소되면 aria-busy를 푼다. 새 글이 붙어도 초점은 옮기지 않는다.
 */
export const FeedDemo = () => {
  const c = useLang(content);
  const baseId = useId();
  const feed = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(PAGE);
  const [phase, setPhase] = useState<Phase>('idle');
  const [current, setCurrent] = useState(-1);
  const [focus, refresh] = useActiveElement();
  const [read, setRead] = useState<Read>({ articles: 0, setSize: '', lastPosition: '', busy: '' });
  const total = c.posts.length;
  const done = loaded >= total;
  const loading = phase === 'loading';

  useEffect(() => {
    const articles = [...(feed.current?.querySelectorAll('article') ?? [])];
    setRead({
      articles: articles.length,
      setSize: articles[0]?.getAttribute('aria-setsize') ?? '',
      lastPosition: articles.at(-1)?.getAttribute('aria-posinset') ?? '',
      busy: feed.current?.getAttribute('aria-busy') ?? '',
    });
    refresh();
  }, [loaded, phase, focus, refresh]);

  const focusArticle = (index: number) =>
    document
      .getElementById(`${baseId}-article-${Math.max(0, Math.min(index, loaded - 1))}`)
      ?.focus();

  const onKeyDown = (event: React.KeyboardEvent) => {
    const { key } = event;
    if (event.ctrlKey && key === 'End') document.getElementById(`${baseId}-more`)?.focus();
    else if (event.ctrlKey && key === 'Home') document.getElementById(`${baseId}-skip`)?.focus();
    else if (key === 'PageDown') focusArticle(current + 1);
    else if (key === 'PageUp') focusArticle(current - 1);
    else return;
    event.preventDefault();
  };

  const respond = (kind: 'success' | 'failure') => {
    if (!loading) return;
    if (kind === 'failure') return setPhase('error');
    const next = Math.min(loaded + PAGE, total);
    setLoaded(next);
    setPhase(next >= total ? 'end' : 'loaded');
  };

  const status = {
    idle: c.status.idle,
    loading: c.status.loading,
    loaded: c.status.loaded(PAGE),
    end: c.status.end(total),
    error: c.status.error,
    canceled: c.status.canceled,
  }[phase];

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <p className="text-xsm">
        <a id={`${baseId}-skip`} href={`#${baseId}-after`} className="underline">
          {c.skip}
        </a>
      </p>
      <div className="flex flex-wrap gap-sm">
        <button type="button" onClick={() => focusArticle(current - 1)} className={controlClass}>
          {c.previous}
        </button>
        <button type="button" onClick={() => focusArticle(current + 1)} className={controlClass}>
          {c.next}
        </button>
      </div>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- feed가 글 사이 이동 키를 맡는다 */}
      <div
        ref={feed}
        role="feed"
        aria-label={c.label}
        aria-busy={loading}
        onKeyDown={onKeyDown}
        className="flex flex-col gap-sm"
      >
        {c.posts.slice(0, loaded).map(([title, body], i) => (
          <article
            key={title}
            id={`${baseId}-article-${i}`}
            // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- feed의 article은 초점을 받는다
            tabIndex={0}
            aria-labelledby={`${baseId}-title-${i}`}
            aria-describedby={`${baseId}-body-${i}`}
            aria-posinset={i + 1}
            aria-setsize={done ? total : -1}
            onFocus={() => setCurrent(i)}
            className="rounded-sm border border-stroke-light p-md text-xsm"
          >
            <p id={`${baseId}-title-${i}`} className="font-semiBold text-text-default">
              {title}
            </p>
            <p id={`${baseId}-body-${i}`}>{body}</p>
          </article>
        ))}
      </div>
      <div className="flex flex-wrap gap-sm">
        <button
          id={`${baseId}-more`}
          type="button"
          aria-disabled={done || loading ? true : undefined}
          onClick={() => !done && !loading && setPhase('loading')}
          className={controlClass}
        >
          {done ? c.noMore : phase === 'error' ? c.retry : c.more}
        </button>
        <button
          type="button"
          aria-disabled={loading ? undefined : true}
          onClick={() => loading && setPhase('canceled')}
          className={controlClass}
        >
          {c.cancel}
        </button>
      </div>
      <p role="status" className="text-xsm">
        {status}
      </p>
      <section
        aria-label={c.server}
        className="flex flex-col gap-sm rounded-sm border border-dashed border-stroke-default p-md text-xsm"
      >
        <p className="font-semiBold text-text-default">{c.server}</p>
        <div className="flex flex-wrap gap-sm">
          {(['success', 'failure'] as const).map((kind) => (
            <button
              key={kind}
              type="button"
              aria-disabled={loading ? undefined : true}
              onClick={() => respond(kind)}
              className={controlClass}
            >
              {c[kind]}
            </button>
          ))}
        </div>
      </section>
      <p id={`${baseId}-after`} tabIndex={-1} className="text-xsm">
        {c.after}
      </p>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.articles, String(read.articles)],
          [c.setSize, <code key="s">{read.setSize}</code>],
          [c.lastPosition, <code key="p">{read.lastPosition}</code>],
          [c.busy, <code key="b">{read.busy}</code>],
          [c.current, current < 0 ? c.none : c.position(current + 1)],
          [c.focus, <code key="f">{focus}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
