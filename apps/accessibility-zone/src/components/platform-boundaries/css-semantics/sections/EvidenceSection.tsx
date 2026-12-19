import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '두 실습의 관찰 값은 모두 페이지의 스크립트가 읽은 것입니다. 값마다 증명하는 범위가 다르므로, 기록할 때 어디서 읽었는지를 함께 적습니다.',
    caption: '읽은 값이 말해 주는 것과 말해 주지 않는 것',
    head: ['읽은 값', '말해 주는 것', '말해 주지 않는 것'],
    rows: [
      [
        'textContent',
        '문서의 글자에 그 내용이 있는지',
        '생성 콘텐츠, 숨겨진 글자의 처리, 이름 계산의 결과',
      ],
      [
        'getComputedStyle의 content',
        '스타일이 그 가상 요소에 어떤 글자를 넣는지',
        '그 글자가 이름에 들어가거나 읽히는지',
      ],
      [
        'getComputedStyle의 display',
        '적용된 display 값',
        '브라우저가 요소의 역할을 어떻게 노출하는지',
      ],
      ['getClientRects의 개수', '요소가 박스를 만드는지', '보조기술이 그 요소를 만나는지'],
      [
        '브라우저의 접근성 검사 도구',
        '그 브라우저가 계산한 역할 · 이름 · 상태',
        '다른 브라우저의 결과와 보조기술의 발화',
      ],
      ['실제 보조기술로 한 과업', '그 조합 · 버전 · 설정에서의 결과', '다른 조합의 결과'],
    ],
    statusIntro:
      '근거 문서도 지위가 다릅니다. 권고와 초안, 설명 문서와 폐기된 기법을 같은 무게로 인용하지 않습니다.',
    statusCaption: '이 글이 참고한 문서의 지위 (2026-12-20 확인)',
    statusHead: ['문서', '지위', '이 글에서 쓴 방식'],
    status: [
      [
        '접근 가능한 이름과 설명 계산 1.1',
        'W3C 권고 (2018-12-18)',
        '내용에서 이름을 낼 때 CSS 생성 글자를 포함한다는 단계의 근거',
      ],
      [
        '접근 가능한 이름과 설명 계산 1.2',
        '작업 초안 (2026-12-16)',
        '바뀌는 중인 문서로만 언급. 판정 근거로 쓰지 않음',
      ],
      [
        'CSS Display 3',
        '후보 권고 초안 (2026-06-05)',
        'display가 의미에 영향을 주지 않는다는 의도의 근거',
      ],
      ['MDN의 display 문서', '설명 문서', '구현이 의도와 다를 수 있다는 안내'],
      ['WCAG 기법 F87', '폐기됨', '일괄 실패로 채점하지 않는 이유'],
    ],
    after:
      '이 글은 어떤 브라우저와 화면 낭독기 조합도 직접 검증하지 않았습니다. 조합별 결과를 적으려면 날짜 · 버전 · 설정 · 과업을 함께 기록합니다. 그 방법은 다음 장에서 다룹니다.',
  },
  en: {
    intro:
      'All observed values in the two exercises are read by the page’s script. Each value proves a different range, so record where you read it along with it.',
    caption: 'What a read value tells and does not tell',
    head: ['Value read', 'What it tells', 'What it does not tell'],
    rows: [
      [
        'textContent',
        'Whether the content is in the document’s text',
        'Generated content, how hidden text is handled, the result of name computation',
      ],
      [
        'content from getComputedStyle',
        'What text the styles put in that pseudo-element',
        'Whether that text enters a name or is read',
      ],
      [
        'display from getComputedStyle',
        'The display value applied',
        'How the browser exposes the element’s role',
      ],
      [
        'Count from getClientRects',
        'Whether the element generates boxes',
        'Whether assistive technology encounters the element',
      ],
      [
        'The browser’s accessibility inspector',
        'The role, name, and state that browser computed',
        'Other browsers’ results and what assistive technology says',
      ],
      [
        'A task done with real assistive technology',
        'The result in that combination, version, and settings',
        'Results in other combinations',
      ],
    ],
    statusIntro:
      'Source documents differ in status too. Do not cite a Recommendation, a draft, an explanatory document, and an obsolete technique with the same weight.',
    statusCaption: 'Status of the documents this page consulted (checked 2026-12-20)',
    statusHead: ['Document', 'Status', 'How this page used it'],
    status: [
      [
        'Accessible Name and Description Computation 1.1',
        'W3C Recommendation (2018-12-18)',
        'Basis for the step that includes CSS generated text when computing a name from content',
      ],
      [
        'Accessible Name and Description Computation 1.2',
        'Working Draft (2026-12-16)',
        'Mentioned only as a document still changing. Not used as a basis for judging',
      ],
      [
        'CSS Display 3',
        'Candidate Recommendation Draft (2026-06-05)',
        'Basis for the intent that display does not affect semantics',
      ],
      [
        'MDN’s display page',
        'Explanatory document',
        'Notice that implementations may differ from the intent',
      ],
      ['WCAG technique F87', 'Obsolete', 'Reason not to grade as a blanket failure'],
    ],
    after:
      'This page did not verify any browser and screen reader combination itself. To write per-combination results, record the date, versions, settings, and task together. The next chapter covers how.',
  },
};

export const EvidenceSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.evidence.id}>
      <DocH2 {...toc.evidence} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.statusIntro}</p>
      <DocTable caption={c.statusCaption} head={c.statusHead} rows={c.status} />
      <p>{c.after}</p>
    </section>
  );
};
