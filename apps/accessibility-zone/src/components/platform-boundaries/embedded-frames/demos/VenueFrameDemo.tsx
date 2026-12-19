'use client';

import { useEffect, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { buttonClass } from '@/components/react-rendering/shared/sessions';
import { controlClass } from '@/components/widgets/shared/styles';

import { describeNode } from '../../shared/describeNode';

/** 프레임 안 문서의 스타일. 부모의 테마 · 글꼴 · 포커스 링은 전달되지 않으므로 문서가 스스로 정한다. 포커스는 브라우저 기본 링이다. */
const FRAME_STYLE =
  'body{margin:0;padding:1rem;font:1rem/1.6 system-ui,sans-serif;overflow-wrap:anywhere}h1{margin:0 0 .5rem;font-size:1.125rem}summary{padding:.5rem 0;cursor:pointer}ol{margin:.25rem 0 0;padding-left:1.5rem}';

const frameDocument = (
  lang: string,
  title: string,
  note: string,
  summary: string,
  steps: string[],
) =>
  `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="color-scheme" content="light dark"><title>${title}</title><style>${FRAME_STYLE}</style></head><body><h1>${title}</h1><p>${note}</p><details><summary>${summary}</summary><ol>${steps.map((step) => `<li>${step}</li>`).join('')}</ol></details></body></html>`;

const route = {
  ko: [
    '지하철역 2번 출구로 나옵니다.',
    '큰길을 따라 200미터 걷습니다.',
    '파란 건물 3층 동쪽 문으로 들어옵니다.',
  ],
  en: [
    'Leave the subway station by exit 2.',
    'Walk 200 meters along the main road.',
    'Enter the blue building by the east door on the third floor.',
  ],
};

const content = {
  ko: {
    practice: '실습',
    instructions:
      'Tab으로 프레임 앞 링크, 프레임 안의 경로, 프레임 뒤 버튼을 차례로 지나고 Shift+Tab으로 되돌아오세요. 그다음 프레임을 쓸 수 없는 상황으로 바꿔 글로 된 경로에 닿는지 봅니다. 가상의 행사장이고 외부로 아무것도 요청하지 않습니다.',
    skip: '프레임을 건너뛰고 글로 된 경로 안내로 가기',
    frameTitle: 'S17 행사장 경로 (교육 예시)',
    document: frameDocument(
      'ko',
      'S17 행사장 오시는 길',
      '가상의 행사장입니다.',
      '지하철역에서 오는 경로',
      route.ko,
    ),
    remove: '프레임을 쓸 수 없는 상황 보기',
    retry: '프레임 다시 시도',
    shown: '상태: 경로 프레임을 표시하고 있습니다.',
    removed: '상태: 경로 프레임을 제거했습니다. 아래 글로 된 경로는 그대로 쓸 수 있습니다.',
    unavailable: '경로 프레임을 표시할 수 없습니다 (교육 예시).',
    textTitle: '글로 된 같은 경로',
    textIntro: 'S17 행사장은 지하철역에서 이렇게 옵니다. 가상의 행사장입니다.',
    steps: route.ko,
    observed: '부모 문서가 읽은 값',
    now: '지금: 부모 문서의 document.activeElement',
    last: '예제 안에서의 마지막: document.activeElement',
    count: '예제 안의 iframe 수',
    inner: '부모가 읽은 iframe.contentDocument',
    innerNull: 'null (부모 스크립트는 읽을 수 없음)',
    innerDocument: '문서를 읽을 수 있음',
    innerNone: '프레임 없음',
    loads: '부모가 들은 load 이벤트 횟수',
    empty: '아직 없음',
    note: '이 값은 부모 문서의 스크립트가 읽은 것입니다. 프레임 안에서 무엇이 초점을 받았는지, 무엇이 읽히는지는 여기 나오지 않습니다. load 횟수는 문서를 읽어 들였다는 신호일 뿐이고 쓸 수 있다는 증거가 아닙니다.',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Tab through the link before the frame, the route inside the frame, and the button after the frame, then come back with Shift+Tab. Next, switch to the situation where the frame is unavailable and see that you reach the route in text. The venue is fictional and nothing is requested from outside.',
    skip: 'Skip the frame and go to the route in text',
    frameTitle: 'S17 venue route (teaching example)',
    document: frameDocument(
      'en',
      'Getting to the S17 venue',
      'This venue is fictional.',
      'Route from the subway station',
      route.en,
    ),
    remove: 'Show the frame as unavailable',
    retry: 'Try the frame again',
    shown: 'State: the route frame is shown.',
    removed: 'State: the route frame was removed. The route in text below still works.',
    unavailable: 'The route frame cannot be shown (teaching example).',
    textTitle: 'The same route in text',
    textIntro:
      'This is how to reach the S17 venue from the subway station. The venue is fictional.',
    steps: route.en,
    observed: 'Values read by the parent document',
    now: 'Now: the parent’s document.activeElement',
    last: 'Last inside the example: document.activeElement',
    count: 'iframes in the example',
    inner: 'iframe.contentDocument read by the parent',
    innerNull: 'null (the parent script cannot read it)',
    innerDocument: 'the document can be read',
    innerNone: 'no frame',
    loads: 'load events heard by the parent',
    empty: 'none yet',
    note: 'These values are read by the parent document’s script. What received focus inside the frame and what is read aloud do not appear here. The load count only signals that a document was loaded; it is not evidence that it can be used.',
  },
};

type Inner = 'null' | 'document' | 'none';
type Observed = { now: string; last: string; count: number; inner: Inner };

/**
 * 17.2 실습. 고정된 srcDoc 문서를 담은 실제 iframe 하나를 프레임 앞 링크와 뒤 버튼 사이에 둔다.
 * sandbox=""로 스크립트 없는 불투명 출처 문서가 되어, 부모는 안쪽 DOM을 읽지 못한다.
 * 글로 된 같은 경로는 처음부터 본문에 있고, 프레임을 제거해도 초점은 누른 버튼에 남는다.
 */
export const VenueFrameDemo = () => {
  const c = useLang(content);
  const area = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(true);
  const [loads, setLoads] = useState(0);
  const [observed, setObserved] = useState<Observed>({
    now: '',
    last: '',
    count: 0,
    inner: 'none',
  });

  useEffect(() => {
    const read = () => {
      const active = document.activeElement;
      const now = describeNode(active);
      const frame = area.current?.querySelector('iframe');
      setObserved((previous) => ({
        now,
        last: area.current?.contains(active) ? now : previous.last,
        count: area.current?.querySelectorAll('iframe').length ?? 0,
        inner: !frame ? 'none' : frame.contentDocument ? 'document' : 'null',
      }));
    };
    // 초점이 프레임 안으로 들어가면 부모 문서에는 포커스 이벤트 대신 window의 blur가 온다.
    const later = () => setTimeout(read, 0);
    read();
    document.addEventListener('focusin', later);
    document.addEventListener('focusout', later);
    window.addEventListener('blur', later);
    window.addEventListener('focus', later);
    return () => {
      document.removeEventListener('focusin', later);
      document.removeEventListener('focusout', later);
      window.removeEventListener('blur', later);
      window.removeEventListener('focus', later);
    };
  }, [shown, loads]);

  const inner = { null: c.innerNull, document: c.innerDocument, none: c.innerNone };

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div ref={area} className="flex flex-col gap-md text-xsm">
        <p>
          <a href="#s17-route-text">{c.skip}</a>
        </p>
        {shown ? (
          <iframe
            title={c.frameTitle}
            srcDoc={c.document}
            sandbox=""
            className="h-64 w-full rounded-sm border border-stroke-light"
            onLoad={() => setLoads((n) => n + 1)}
          />
        ) : (
          <p className="rounded-sm border border-dashed border-stroke-light p-md">
            {c.unavailable}
          </p>
        )}
        <div>
          <button
            type="button"
            className={cx(controlClass, buttonClass)}
            onClick={() => setShown(!shown)}
          >
            {shown ? c.remove : c.retry}
          </button>
        </div>
        <p className="font-semiBold text-text-default">{shown ? c.shown : c.removed}</p>
        <section
          id="s17-route-text"
          tabIndex={-1}
          aria-labelledby="s17-route-text-title"
          className="rounded-sm border border-stroke-light p-md"
        >
          <h3 id="s17-route-text-title" className="font-semiBold text-text-default">
            {c.textTitle}
          </h3>
          <p>{c.textIntro}</p>
          <ol className="list-decimal pl-xl">
            {c.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.now, observed.now || c.empty],
          [c.last, observed.last || c.empty],
          [c.count, observed.count],
          [c.inner, inner[observed.inner]],
          [c.loads, loads],
        ]}
      >
        <p className="mt-sm text-text-light">{c.note}</p>
      </ObservedPanel>
    </PracticeFrame>
  );
};
