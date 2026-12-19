import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { BoundaryRecordDemo } from '../demos/BoundaryRecordDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '17장의 과업은 “일정 알림을 확인하고 행사 공지를 읽는다”였습니다. 누군가 이 과업을 끝내지 못했다고 알려 왔을 때, 고치기 전에 먼저 할 일은 어느 경계에서 정보가 사라졌는지 좁히는 것입니다.',
    caption: '17장의 네 경계와 직접 볼 수 있는 정상 예시',
    head: ['경계', '정보가 사라지는 자리', '견줄 정상 예시'],
    rows: (locale: Locale) => [
      [
        '문서 트리와 Shadow 트리',
        'ID 참조와 바깥 스타일이 경계를 넘지 못함',
        <PageLink key="1" locale={locale} id="shadow-dom-boundaries" />,
      ],
      [
        '부모 문서와 프레임 안 문서',
        '프레임의 title은 안쪽 내용의 이름이 아님. 부모는 안쪽을 읽지 못할 수 있음',
        <PageLink key="2" locale={locale} id="embedded-frames" />,
      ],
      [
        '작성 단계와 발행된 결과',
        '붙여넣기 · 정제 · 저장 · 내보내기에서 구조와 대안이 빠짐',
        <PageLink key="3" locale={locale} id="editor-and-user-content" />,
      ],
      [
        '문서의 글자와 스타일',
        '스타일시트에만 있는 글자, display 변경 뒤의 의미 노출',
        '이 페이지의 두 실습',
      ],
    ],
    how: '아래 두 사례는 고정된 문제 상황입니다. 실제 버그를 재현한 것이 아니라 진단 기록을 연습하는 자료입니다. 사례마다 위 표의 정상 예시에서 같은 값을 직접 읽어 견준 다음, 일곱 칸을 채웁니다.',
    cases: [
      '사례 1: 편집기 미리보기에서는 표지 이미지에 대체 텍스트가 있었는데, 발행된 공지의 HTML에는 alt 속성이 없습니다.',
      '사례 2: 행사장 경로 프레임에 title은 있습니다. 그런데 한 사용자가 프레임 안의 경로를 읽을 수 없다고 제보했습니다. 제보에는 환경이 적혀 있지 않습니다.',
    ],
    calloutTitle: '확인하지 못한 제보로 결함을 확정하지 않습니다',
    callout:
      '사례 2에서 직접 관찰한 것은 title이 있다는 것뿐입니다. 안쪽 문서의 결함도, 공급자의 책임도 아직 가설입니다. 기록에는 관찰과 가설을 나눠 적고, 다른 원인 하나를 어떻게 배제할지 함께 적습니다. 재검사 조건은 “고쳤다”가 아니라 같은 조합에서 과업을 끝낼 수 있다는 것으로 씁니다.',
    close:
      '이 기록이 있으면 받는 사람이 같은 자리에서 같은 값을 읽어 볼 수 있습니다. 17장은 여기서 끝납니다.',
  },
  en: {
    intro:
      'Chapter 17’s task was “check the schedule reminder and read the event notice”. When someone tells you they could not finish it, the first thing to do before fixing is to narrow down the boundary where the information disappeared.',
    caption: 'Chapter 17’s four boundaries and a normal example you can inspect',
    head: ['Boundary', 'Where information disappears', 'Normal example to compare'],
    rows: (locale: Locale) => [
      [
        'Document tree and shadow tree',
        'ID references and outer styles do not cross the boundary',
        <PageLink key="1" locale={locale} id="shadow-dom-boundaries" />,
      ],
      [
        'Parent document and the document in the frame',
        'The frame’s title is not the name of the inner content. The parent may be unable to read the inside',
        <PageLink key="2" locale={locale} id="embedded-frames" />,
      ],
      [
        'Authoring step and published result',
        'Structure and alternatives are dropped in paste, sanitizing, saving, and export',
        <PageLink key="3" locale={locale} id="editor-and-user-content" />,
      ],
      [
        'Document text and styles',
        'Text that lives only in a stylesheet; exposure after a display change',
        'The two exercises on this page',
      ],
    ],
    how: 'The two cases below are fixed problem situations. They do not reproduce a real bug; they are material for practicing a diagnosis record. For each case, read the same value yourself in the normal example from the table above, compare, then fill in the seven cells.',
    cases: [
      'Case 1: the editor preview showed a text alternative on the sign image, but the published notice’s HTML has no alt attribute.',
      'Case 2: the venue route frame has a title. A user reported that the route inside the frame cannot be read. The report does not state the environment.',
    ],
    calloutTitle: 'Do not confirm a defect from a report you have not verified',
    callout:
      'In case 2, the only thing observed directly is that the title exists. A defect in the inner document and the supplier’s responsibility are both still hypotheses. Write observation and hypothesis apart in the record, and write how you will rule out one other cause. State the retest condition not as “fixed” but as being able to finish the task in the same combination.',
    close:
      'With this record, the person receiving it can read the same value in the same place. Chapter 17 ends here.',
  },
};

export const TaskSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.task.id}>
      <DocH2 {...toc.task} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows(locale)} />
      <p>{c.how}</p>
      <ul>
        {c.cases.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <BoundaryRecordDemo />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
      <p>{c.close}</p>
    </section>
  );
};
