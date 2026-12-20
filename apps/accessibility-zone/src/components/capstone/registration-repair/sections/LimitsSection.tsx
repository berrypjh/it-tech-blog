import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '참조 화면의 다섯 단계는 한 문서 안에서 바뀝니다. 23.1에서 이 페이지로 온 것은 문서가 바뀐 것입니다. 둘은 확인하는 것이 다릅니다.',
    moveCaption: '단계 변경과 문서 이동에서 확인할 것',
    moveHead: ['구분', '바뀌는 것', '확인할 것'],
    moves: [
      [
        '한 문서 안의 단계 변경 (참조 화면의 1~5단계)',
        '주소와 문서 제목은 그대로. 단계의 제목과 내용이 바뀜',
        '초점이 새 단계의 제목으로 갔는지, 상태 글이 한 곳에 한 번 바뀌었는지',
      ],
      [
        '문서 이동 (23.1의 다음 페이지 링크로 이 페이지에 옴)',
        '주소와 문서 제목이 바뀜',
        '새 문서의 제목과 h1, 이동 뒤 읽기 위치. Next.js의 경로 알림은 document.title, h1, 경로 순으로 이름을 찾음',
      ],
    ],
    moveAfter:
      '참조 화면은 단계가 바뀔 때 주소를 바꾸지 않고, 경로 알림을 흉내 내는 영역도 두지 않았습니다. 상태 글 영역은 하나뿐입니다.',
    limitsCaption: '이 화면이 말하는 것과 말하지 않는 것',
    limitsHead: ['항목', '이 화면에서 본 것', '말하지 않는 것'],
    limits: [
      [
        '교육용 본인 확인',
        '공개된 교육용 코드나 코드 없는 방법으로 다음 단계에 감',
        '실제 계정이나 보안 검증을 다룬 것이 아님',
      ],
      [
        '중복 제출',
        '기다리는 동안 누른 제출은 화면에서 요청을 늘리지 않음',
        '실제 서버가 중복 요청을 한 번만 처리한다는 보장이 아님',
      ],
      [
        '상태 글',
        '상태 글 영역의 글자가 뜻이 바뀔 때 한 번 바뀜',
        '모든 보조기술이 정확히 한 번 읽는다는 뜻이 아님. 실제 읽기는 실제 기기에서 따로 기록',
      ],
      [
        '취소 창',
        '네이티브 dialog를 모달로 엶. 처음 초점은 “취소하지 않고 닫기”에 둠',
        'HTML이 기본으로 해 주는 것과 작성 안내의 권고는 다른 근거임. 이 화면은 권고를 따른 한 가지 예',
      ],
      [
        '기준 판정',
        '판정하지 않음',
        '인증, 중복 입력, 오류 예방 기준의 충족 여부. 적용 조건과 예외를 따로 검토해야 함',
      ],
    ],
    criteria: '인증과 오류 예방 기준의 적용 조건과 예외는 ',
    criteriaMid: '와 ',
    criteriaTail: '에서 원문과 함께 다뤘습니다.',
    calloutTitle: '권고와 기본 동작을 나눠 적습니다',
    callout:
      'ARIA 작성 안내는 되돌리기 어려운 마지막 단계의 대화상자에서 가장 덜 파괴적인 동작에 처음 초점을 두는 것이 바람직할 수 있다고 권합니다. 또 대화상자를 연 요소가 더는 없으면 작업 흐름에 맞는 다른 요소로 초점을 둔다고 적습니다. 참조 화면의 취소 창은 이 권고를 따랐습니다. 권고는 규범이 아닙니다.',
  },
  en: {
    intro:
      'The five steps of the reference screen change inside one document. Coming from 23.1 to this page changed the document. What you check differs between the two.',
    moveCaption: 'What to check in a step change and in document navigation',
    moveHead: ['Kind', 'What changes', 'What to check'],
    moves: [
      [
        'A step change inside one document (steps 1 to 5 of the reference screen)',
        'The address and document title stay. The step heading and content change',
        'Whether focus went to the heading of the new step, and whether the status text changed once in one place',
      ],
      [
        'Document navigation (coming to this page by the next-page link of 23.1)',
        'The address and document title change',
        'The title and h1 of the new document, and the reading position after moving. The Next.js route announcer looks for the name in document.title, then h1, then the pathname',
      ],
    ],
    moveAfter:
      'The reference screen does not change the address when the step changes, and has no region imitating a route announcement. There is only one status text region.',
    limitsCaption: 'What this screen says and does not say',
    limitsHead: ['Item', 'What was seen on this screen', 'What it does not say'],
    limits: [
      [
        'Teaching identity check',
        'Going to the next step with the published teaching code or the method without a code',
        'It does not cover real accounts or security verification',
      ],
      [
        'Duplicate submission',
        'Submitting while waiting does not add a request on the screen',
        'It is no guarantee that a real server processes duplicate requests only once',
      ],
      [
        'Status text',
        'The text of the status region changes once when its meaning changes',
        'It does not mean every assistive technology reads it exactly once. Real reading is recorded separately on real devices',
      ],
      [
        'Cancel window',
        'A native dialog is opened as modal. Initial focus is on “Close without cancelling”',
        'What HTML does by default and what authoring guidance advises are different grounds. This screen is one example following the advice',
      ],
      [
        'Criterion verdicts',
        'No verdict is given',
        'Whether the authentication, redundant entry, and error prevention criteria are met. Their conditions and exceptions must be reviewed separately',
      ],
    ],
    criteria:
      'The conditions and exceptions of the authentication and error prevention criteria were covered, with the source text, in ',
    criteriaMid: ' and ',
    criteriaTail: '.',
    calloutTitle: 'Write advice and default behavior apart',
    callout:
      'The ARIA authoring guide advises that in a dialog holding the final step of a process that is not easily reversible, it may be advisable to set initial focus on the least destructive action. It also says that when the element that opened the dialog no longer exists, focus is set on another element that fits the work flow. The cancel window of the reference screen follows this advice. Advice is not normative.',
  },
};

export const LimitsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.limits.id}>
      <DocH2 {...toc.limits} />
      <p>{c.intro}</p>
      <DocTable caption={c.moveCaption} head={c.moveHead} rows={c.moves} />
      <p>{c.moveAfter}</p>
      <DocTable caption={c.limitsCaption} head={c.limitsHead} rows={c.limits} />
      <p>
        {c.criteria}
        <PageLink locale={locale} id="authentication-paths" hash="synthetic-sign-in" />
        {c.criteriaMid}
        <PageLink locale={locale} id="timeouts-and-confirmation" hash="final-task" />
        {c.criteriaTail}
      </p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
