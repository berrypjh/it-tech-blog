import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { NormativeQuote } from '@/components/shared/NormativeQuote';
import { wcag22 } from '@/components/shared/wcag';

import { INPUT_CHECKED_ON } from '../../shared/sources';
import { getToc } from '../toc';

const content = {
  ko: {
    task: '과업은 행사 순서 [A, B, C]에서 B를 C 아래로 옮기는 일입니다. 먼저 예측해 보세요. 끌어서 옮기는 목록에 화살표 키 조작을 더했다면 끌지 못하는 사람의 길이 생긴 걸까요?',
    answer:
      '키보드를 쓰는 사람의 길은 생겼지만, 한 손가락으로 누르기만 할 수 있는 사람의 길은 아직 없습니다. 기준 둘이 이 문제를 나눠 다룹니다. 둘은 대상이 다르므로 따로 판정합니다.',
    caption: '2.5.1과 2.5.7의 차이',
    head: ['기준', '대상이 되는 조작', '요구', '예외'],
    rows: [
      [
        '2.5.1 Pointer Gestures (A)',
        '여러 포인터를 쓰는 제스처(두 손가락 벌리기), 지나간 경로가 뜻을 갖는 제스처(특정 모양 그리기)',
        '경로 없는 단일 포인터로도 조작할 수 있음',
        '그 제스처가 필수인 경우',
      ],
      [
        '2.5.7 Dragging Movements (AA)',
        '누른 채 요소를 끌고 가 떼는 조작. 시작과 끝만 뜻을 가짐',
        '끌지 않는 단일 포인터로도 할 수 있음',
        '끌기가 필수이거나, 사용자 에이전트가 정한 기능을 작성자가 바꾸지 않은 경우',
      ],
    ],
    cite: 'WCAG 2.2 — 2.5.7 Dragging Movements',
    scope:
      '두 기준 모두 포인터 동작을 해석하는 웹 콘텐츠에 적용됩니다. 브라우저의 스크롤처럼 사용자 에이전트가 제공하는 끌기는 대상이 아니고, 그 대안은 사용자 에이전트의 책임입니다. 다만 Understanding 문서는 콘텐츠가 사용자 에이전트의 스크롤을 막거나 스크롤을 직접 구현했다면 기준이 적용된다고 설명합니다.',
    calloutTitle: '키보드 조작만으로는 단일 포인터 대안이 되지 않습니다',
    callout:
      '터치 화면만 있는 사람에게는 키보드가 없습니다. 두 기준이 요구하는 것은 포인터로 누르거나 탭해서 쓰는 대안이고, 키보드 조작은 그와 별개로 2.1.1이 요구합니다.',
  },
  en: {
    task: 'The task is moving B below C in the event order [A, B, C]. Predict first. If you added arrow key handling to a drag-to-reorder list, is there now a path for people who cannot drag?',
    answer:
      'There is a path for keyboard users, but still none for someone who can only press with one finger. Two criteria split this problem. They cover different things, so judge them separately.',
    caption: 'How 2.5.1 and 2.5.7 differ',
    head: ['Criterion', 'Operation in scope', 'Requirement', 'Exception'],
    rows: [
      [
        '2.5.1 Pointer Gestures (A)',
        'Gestures using several pointers (two-finger spread) and gestures where the path taken matters (drawing a specific shape)',
        'Operable with a single pointer without a path',
        'When that gesture is essential',
      ],
      [
        '2.5.7 Dragging Movements (AA)',
        'Pressing an element, moving it, and releasing; only the start and end matter',
        'Achievable with a single pointer without dragging',
        'When dragging is essential, or the user agent determines the functionality and the author does not modify it',
      ],
    ],
    cite: 'WCAG 2.2 — 2.5.7 Dragging Movements',
    scope:
      'Both criteria apply to web content that interprets pointer actions. Dragging the user agent provides, such as browser scrolling, is out of scope, and its alternative is the user agent’s responsibility. The Understanding document explains, though, that the criterion applies when content suppresses the user agent’s scrolling or implements its own.',
    calloutTitle: 'Keyboard operation alone is not a single pointer alternative',
    callout:
      'Someone with only a touch screen has no keyboard. What the two criteria require is an alternative used by pressing or tapping with a pointer; keyboard operation is required separately by 2.1.1.',
  },
};

export const CriteriaSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.criteria.id}>
      <DocH2 {...toc.criteria} />
      <p>{c.task}</p>
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <NormativeQuote
        locale={locale}
        href={wcag22('dragging-movements')}
        cite={c.cite}
        checkedOn={INPUT_CHECKED_ON}
      >
        All functionality that uses a dragging movement for operation can be achieved by a single
        pointer without dragging, unless dragging is essential or the functionality is determined by
        the user agent and not modified by the author.
      </NormativeQuote>
      <p>{c.scope}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
