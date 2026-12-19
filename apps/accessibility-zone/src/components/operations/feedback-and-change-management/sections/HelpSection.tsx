import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 사용자가 도움이 필요한 순간에 연락할 길을 찾고, 조직이 그 연락을 해결까지 끌고 가게 하는 것입니다. 먼저 표준이 요구하는 것과 서비스 설계로 정하는 것을 나눕니다.',
    predict:
      '먼저 예상해 보세요. WCAG 2.2의 3.2.6 Consistent Help를 충족하려면 모든 사이트에 문의 창구를 새로 만들어야 할까요?',
    caption: '3.2.6 Consistent Help (Level A)가 묻는 것과 묻지 않는 것',
    head: ['구분', '내용'],
    rows: [
      ['적용되는 때', '웹 페이지에 도움 수단이 있고, 그 수단이 한 묶음의 여러 페이지에 반복될 때'],
      [
        '도움 수단의 종류',
        '사람의 연락처 정보, 사람과 연락하는 수단, 스스로 해결하는 수단, 완전히 자동화된 연락 수단',
      ],
      ['요구하는 것', '그 수단이 다른 페이지 내용에 대해 같은 상대적 순서로 놓임'],
      ['예외', '사용자가 시작한 변경'],
      ['요구하지 않는 것', '도움 수단을 제공하는 것 자체. 특정 채널을 만드는 것'],
    ],
    answer:
      '아닙니다. Understanding 문서는 이 기준의 의도가 도움을 제공하도록 요구하는 것이 아니라고 적고 있습니다. 도움 수단이 있고 여러 페이지에 반복될 때, 그 위치가 일관되어야 한다는 기준입니다. 일관된 도움의 위치는 ',
    answerTail: '에서도 다뤘습니다.',
    designTitle: '여기서부터는 서비스 설계 제안입니다',
    design:
      '접근 가능한 연락 수단을 둘 이상 두는 것, 접근 가능하지 않은 문의 폼밖에 없을 때의 다른 길을 두는 것은 표준의 요구가 아니고 이 페이지의 제안입니다. 한 가지 수단만 있으면 그 수단을 쓸 수 없는 사람은 문제를 알릴 수 없습니다. 접근성 문제를 알리려는 사람에게 접근할 수 없는 폼을 다시 쓰라고 안내하지 않습니다.',
    twoCaption: '두 가지 질문은 담당과 근거가 다릅니다',
    twoHead: ['질문', '답하는 곳', '확인하는 근거'],
    two: [
      [
        '어디서 어떻게 연락하는가',
        '화면의 도움 수단, 접근성 안내문의 회신 경로',
        '각 연락 수단을 실제로 끝까지 써 본 기록',
      ],
      [
        '담당자가 무엇으로 해결을 확인하는가',
        '제보 기록',
        '재현 기록, 수정 버전, 재검증 결과, 제보한 사람에게 결과를 알린 기록',
      ],
    ],
    twoAfter:
      '연락할 길이 있어도 그 뒤의 기록이 없으면 제보는 사라집니다. 반대로 기록 체계가 있어도 연락할 길이 막혀 있으면 기록할 것이 들어오지 않습니다. 둘을 따로 확인합니다.',
  },
  en: {
    intro:
      'The task is for a user to find a way to make contact at the moment help is needed, and for the organization to carry that contact through to resolution. First separate what the standard requires from what service design decides.',
    predict:
      'Predict first. To satisfy WCAG 2.2 3.2.6 Consistent Help, must every site create a new enquiry channel?',
    caption: 'What 3.2.6 Consistent Help (Level A) asks and does not ask',
    head: ['Aspect', 'Content'],
    rows: [
      [
        'When it applies',
        'When a web page contains help mechanisms and those mechanisms are repeated on multiple pages within a set',
      ],
      [
        'Kinds of help mechanism',
        'Human contact details, human contact mechanism, self-help option, a fully automated contact mechanism',
      ],
      ['What it requires', 'They occur in the same order relative to other page content'],
      ['Exception', 'A change initiated by the user'],
      [
        'What it does not require',
        'Providing a help mechanism at all. Creating a particular channel',
      ],
    ],
    answer:
      'No. The Understanding document says it is not the intent of this criterion to require authors to provide help. It is a criterion that when help mechanisms exist and repeat across pages, their position is consistent. The consistent position of help was also covered in ',
    answerTail: '.',
    designTitle: 'From here on these are service design suggestions',
    design:
      'Offering two or more accessible means of contact, and another path when the only enquiry form is inaccessible, are not requirements of the standard but suggestions of this page. With only one means, a person who cannot use it cannot report a problem. Do not direct someone trying to report an accessibility problem back to a form they cannot access.',
    twoCaption: 'The two questions have different owners and evidence',
    twoHead: ['Question', 'Where it is answered', 'Evidence that confirms it'],
    two: [
      [
        'Where and how to make contact',
        'The help mechanisms on screen; the reply path in the accessibility statement',
        'A record of actually using each means of contact through to the end',
      ],
      [
        'What the owner uses to confirm a resolution',
        'The report record',
        'Reproduction record, fixed version, retest result, and the record of telling the reporter the result',
      ],
    ],
    twoAfter:
      'Even with a way to make contact, without the record behind it the report disappears. Conversely, with a record system but a blocked way to make contact, nothing arrives to record. Check the two separately.',
  },
};

export const HelpSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.help.id}>
      <DocH2 {...toc.help} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>
        {c.answer}
        <PageLink locale={locale} id="clear-content" />
        {c.answerTail}
      </p>
      <Callout variant="note" title={c.designTitle}>
        {c.design}
      </Callout>
      <DocTable caption={c.twoCaption} head={c.twoHead} rows={c.two} />
      <p>{c.twoAfter}</p>
    </section>
  );
};
