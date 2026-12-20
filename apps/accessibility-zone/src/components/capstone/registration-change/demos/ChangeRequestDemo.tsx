'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { controlClass } from '@/components/widgets/shared/styles';

type CardId = 'CR-A' | 'CR-B';
const CARD_IDS: CardId[] = ['CR-A', 'CR-B'];

type Card = { title: string; rows: [string, string][] };

const copy = {
  ko: {
    practice: '실습',
    instructions:
      '기존 과업의 기대를 먼저 적은 뒤, 요청 한 장을 골라 엽니다. 요청은 가상이고 저장되지 않습니다.',
    open: (id: CardId) => `변경 요청 ${id} 열기`,
    close: '요청 닫기',
    none: '열린 요청: 없음',
    current: (id: CardId) => `열린 요청: ${id}`,
    cards: {
      'CR-A': {
        title: '변경 요청 CR-A: 검토하는 동안 R18 접수가 마감됨',
        rows: [
          ['현상', '사용자가 4단계에서 내용을 검토하는 동안 R18의 접수가 마감됩니다.'],
          [
            '제약',
            'R17로 자동으로 바꾸지 않습니다. 신청 방식과 본인 확인은 그대로 둡니다. 회차를 직접 다시 고른 뒤에만 다음으로 갑니다.',
          ],
          [
            '사용자 목표',
            '무엇이 바뀌었는지 알고, 넣은 내용을 잃지 않고, 다음에 할 일을 스스로 정합니다.',
          ],
          [
            '고정한 순서와 데이터',
            'R18 선택 → 교육용 확인 → ‘현장’ → 검토 화면 도착 → R18 마감 → 제출. 신청자는 P03입니다.',
          ],
          [
            '작업 사본에 더할 최소한',
            '회차 데이터에 마감 여부 하나, 응답 조절기에 “R18 마감 전달” 하나. 내 파일과 그 사본에만 더합니다.',
          ],
          [
            '먼저 확인할 것',
            '바꾸기 전 화면에서 같은 순서를 해 보고, 위 제약 가운데 무엇이 지켜지지 않는지 증거 기록으로 남깁니다.',
          ],
          [
            '검증을 시작할 곳',
            '검토 화면에서 마감을 전달한 직후. 단계와 초점, 상태 글, 선택한 회차, 신청 방식, 확정 건수를 봅니다.',
          ],
          [
            '이미 지켜진다면',
            '요구를 하나 더 정합니다. 예: 마감이 제출 응답을 기다리는 동안 도착합니다.',
          ],
        ],
      },
      'CR-B': {
        title: '변경 요청 CR-B: 길어진 제목과 뒤바뀐 목록 순서',
        rows: [
          [
            '현상',
            '번역으로 회차 제목이 길어지고, 320 CSS 픽셀 폭에서 이름이 같은 두 회차가 오후, 오전 순서로 들어옵니다.',
          ],
          [
            '제약',
            '시각과 대상이 잘리거나 가려지지 않습니다. 목록 순서가 바뀌어도 고른 회차는 같은 회차입니다.',
          ],
          ['사용자 목표', '두 회차를 구별하고, 고른 회차 하나를 끝까지 유지합니다.'],
          [
            '고정한 순서와 데이터',
            '제목 “지역 기록 보존과 구술 채록을 위한 기록 워크숍”, 대상 “성인”. 목록은 R18, R17 순서로 오고, R18을 고른 뒤 다시 불러오면 R17, R18 순서로 옵니다.',
          ],
          [
            '작업 사본에 더할 최소한',
            '회차 데이터에 긴 제목과 대상 하나씩, 목록 응답의 순서. 내 파일과 그 사본에만 더합니다.',
          ],
          [
            '먼저 확인할 것',
            '바꾸기 전 화면을 320 CSS 픽셀 폭으로 열어 같은 순서를 해 보고, 위 제약 가운데 무엇이 지켜지지 않는지 증거 기록으로 남깁니다.',
          ],
          [
            '검증을 시작할 곳',
            '320 CSS 픽셀 폭의 1단계. 가로 스크롤, 라벨의 시각과 대상, 다시 불러온 뒤의 선택을 봅니다.',
          ],
          [
            '이미 지켜진다면',
            '요구를 하나 더 정합니다. 예: 글자 크기를 가장 크게 한 설정에서도 같아야 합니다.',
          ],
        ],
      },
    } as Record<CardId, Card>,
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Write down the expectations of the existing task first, then choose one request and open it. The requests are fictional and nothing is saved.',
    open: (id: CardId) => `Open change request ${id}`,
    close: 'Close the request',
    none: 'Open request: none',
    current: (id: CardId) => `Open request: ${id}`,
    cards: {
      'CR-A': {
        title: 'Change request CR-A: R18 closes while it is being reviewed',
        rows: [
          [
            'What happens',
            'While the user reviews the content in step 4, registration for R18 closes.',
          ],
          [
            'Constraints',
            'Do not switch to R17 automatically. Keep the registration method and the identity check. Go on only after the user chooses a session again.',
          ],
          [
            'User goal',
            'Know what changed, lose nothing entered, and decide what to do next for themselves.',
          ],
          [
            'Fixed order and data',
            'Choose R18 → teaching check → “On site” → arrive at the review screen → R18 closes → submit. The applicant is P03.',
          ],
          [
            'The minimum to add in your working copy',
            'One closed flag in the session data, and one “Deliver R18 closing” in the response controller. Add them only to your file and its copies.',
          ],
          [
            'Check first',
            'Do the same order on the screen before changing it, and keep an evidence record of which of the constraints above is not kept.',
          ],
          [
            'Where to start verifying',
            'Right after delivering the closing on the review screen. Look at the step and focus, status text, chosen session, registration method, and confirmed count.',
          ],
          [
            'If it is already kept',
            'Set one more requirement. For example: the closing arrives while waiting for the submit response.',
          ],
        ],
      },
      'CR-B': {
        title: 'Change request CR-B: a longer title and a reversed list order',
        rows: [
          [
            'What happens',
            'Translation makes the session title longer, and at a width of 320 CSS pixels the two sessions with the same name arrive in the order afternoon, morning.',
          ],
          [
            'Constraints',
            'The time and the audience are not cut off or covered. The chosen session stays the same session when the list order changes.',
          ],
          ['User goal', 'Tell the two sessions apart, and keep the one chosen session to the end.'],
          [
            'Fixed order and data',
            'Title “Records workshop for preserving local records and collecting oral histories”, audience “Adults”. The list arrives as R18, R17, and after choosing R18 and reloading it arrives as R17, R18.',
          ],
          [
            'The minimum to add in your working copy',
            'A long title and an audience for each session, and the order of the list response. Add them only to your file and its copies.',
          ],
          [
            'Check first',
            'Open the screen at a width of 320 CSS pixels before changing it, do the same order, and keep an evidence record of which of the constraints above is not kept.',
          ],
          [
            'Where to start verifying',
            'Step 1 at a width of 320 CSS pixels. Look at horizontal scrolling, the time and audience in the labels, and the choice after reloading.',
          ],
          [
            'If it is already kept',
            'Set one more requirement. For example: it must hold with the largest text size setting too.',
          ],
        ],
      },
    } as Record<CardId, Card>,
  },
};

/**
 * 변경 요청 두 장 가운데 하나를 사용자가 골라 연다. 열기 전에는 요청의 글을 렌더하지 않는다.
 * 열면 요청 제목으로, 닫으면 연 버튼으로 초점이 간다. 타이머 · 저장 · 전송은 없다.
 */
export const ChangeRequestDemo = () => {
  const c = useLang(copy);
  const id = useId();
  const [open, setOpen] = useState<CardId | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const triggers = useRef<Partial<Record<CardId, HTMLButtonElement | null>>>({});
  const card = open ? c.cards[open] : null;

  useEffect(() => {
    if (open) title.current?.focus();
  }, [open]);

  const close = () => {
    const from = open;
    setOpen(null);
    if (from) triggers.current[from]?.focus();
  };

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div className="flex flex-wrap gap-sm">
        {CARD_IDS.map((cardId) => (
          <button
            key={cardId}
            type="button"
            ref={(node) => {
              triggers.current[cardId] = node;
            }}
            aria-expanded={open === cardId}
            className={controlClass}
            onClick={() => setOpen(cardId)}
          >
            {c.open(cardId)}
          </button>
        ))}
      </div>
      <p className="text-xsm">{open ? c.current(open) : c.none}</p>
      {card && (
        <section
          aria-labelledby={`${id}-title`}
          className="flex min-w-0 flex-col gap-sm rounded-sm border border-stroke-light p-md text-xsm"
        >
          <h3
            id={`${id}-title`}
            ref={title}
            tabIndex={-1}
            className="text-xsm font-semiBold text-text-default"
          >
            {card.title}
          </h3>
          <dl className="flex flex-col gap-sm">
            {card.rows.map(([name, text]) => (
              <div key={name}>
                <dt className="font-semiBold text-text-default">{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <div>
            <button type="button" className={controlClass} onClick={close}>
              {c.close}
            </button>
          </div>
        </section>
      )}
    </PracticeFrame>
  );
};
