import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '공급자가 접근성 보고서를 보냈습니다. 아래 두 열은 가상의 자료입니다. 왼쪽은 공급자가 낸 보고서가 다룬 것이고, 오른쪽은 우리가 실제로 쓰는 것입니다.',
    predict: '먼저 예상해 보세요. 두 열에서 같은 것은 몇 가지일까요?',
    caption: '공급자 보고서의 범위와 실제 연동의 대조 (가상)',
    head: ['항목', '공급자 보고서가 다룬 것', '우리가 실제로 쓰는 것', '일치'],
    rows: [
      [
        '대상',
        '공급자 본사 웹사이트의 신청 화면',
        '우리 화면에 프레임으로 넣은 신청 위젯과 한글 확인서 PDF',
        '불일치',
      ],
      ['버전', '이전 버전', '현행 버전', '불일치'],
      ['날짜', '이전 버전 출시 무렵', '현행 버전은 그 뒤에 나옴', '불일치'],
      ['방법', '공급자 자체 평가. 방법은 적혀 있지 않음', '—', '미확인'],
      ['조합', '적혀 있지 않음', '우리가 정한 지원 조합', '미확인'],
      ['제외', 'PDF 문서, 다른 언어 화면', '한글 확인서 PDF가 핵심 과업의 일부', '불일치'],
      [
        '미해결',
        '알려진 문제 2건. 개선 기한 없음',
        '그 2건이 현행 버전에 남아 있는지 모름',
        '미확인',
      ],
      ['개선 기한', '적혀 있지 않음', '계약에 기한을 넣어야 함', '불일치'],
      [
        '연락 · 상향 요청',
        '일반 문의 주소',
        '담당 창구와, 기한을 넘겼을 때 올릴 경로가 필요',
        '불일치',
      ],
    ],
    answer:
      '하나도 없습니다. 여섯 항목이 불일치이고 세 항목은 미확인입니다. 보고서가 거짓이라는 뜻은 아닙니다. 보고서는 그 문서가 밝힌 대상에 대해서만 말합니다. 우리가 쓰는 임베드와 PDF에 대해서는 아무 말도 하지 않습니다.',
    request:
      '다음 조치는 둘입니다. 공급자에게 현행 임베드와 확인서 PDF를 대상으로 한 자료, 평가 방법과 조합, 미해결 문제의 개선 기한을 요청합니다. 그리고 답을 기다리는 동안에도 우리 쪽에서 직접 확인합니다.',
    directCaption: '실제 연동에서 직접 확인할 조건',
    directHead: ['대상', '확인할 조건'],
    direct: [
      ['임베드: 본문 진입', '우리 화면의 본문에서 위젯의 첫 조작 요소까지 키보드로 이를 수 있음'],
      ['임베드: 프레임 제목', '프레임에 목적을 알 수 있는 제목이 있음'],
      [
        '임베드: 진입 · 탈출 · 복귀',
        '프레임 안으로 들어가고, 밖으로 나오고, 신청을 마친 뒤 우리 화면의 예측할 수 있는 위치로 돌아옴',
      ],
      [
        '임베드: 오류 복구',
        '입력 오류와 시간 초과에서 오류를 찾고 다시 시도할 수 있음. 입력한 내용이 남음',
      ],
      ['확인서 PDF: 제목 · 언어', '문서 제목이 있고 문서 언어가 한국어로 지정됨'],
      [
        '확인서 PDF: 읽기 순서 · 표 · 링크',
        '읽기 순서가 보이는 순서와 같고, 표에 머리글이 있고, 링크의 목적을 알 수 있음',
      ],
      ['동등한 HTML 정보', '확인서와 같은 정보가 웹 화면에도 있고, PDF와 같은 시점의 최신 내용임'],
    ],
    directNote:
      '이 표는 확인할 조건의 목록입니다. 이 페이지는 어떤 것도 확인하지 않았습니다. 가상의 위젯과 PDF이기 때문입니다. 실제로 확인하면 조건마다 확인한 빌드, 조합, 날짜, 결과를 적습니다.',
    calloutTitle: '공급자의 답변은 한 가지 근거입니다',
    callout:
      '공급자가 “현행 버전도 문제없습니다”라고 답해도 통합된 제품이 합격한 것은 아닙니다. 공급자는 자기 제품을 말할 수 있고, 우리 화면에 붙인 결과는 우리가 확인해야 합니다. 답변은 출처와 날짜를 붙여 근거의 하나로 보관하고, 직접 확인한 기록과 따로 둡니다.',
  },
  en: {
    intro:
      'The supplier sent an accessibility report. The two columns below are fictional material. The left is what the supplier’s report covered, and the right is what we actually use.',
    predict: 'Predict first. How many things are the same in the two columns?',
    caption: 'The scope of the supplier report against the real integration (fictional)',
    head: ['Item', 'What the supplier report covered', 'What we actually use', 'Match'],
    rows: [
      [
        'Target',
        'The registration screen of the supplier’s own website',
        'The registration widget put into our screen as a frame, and the Korean confirmation PDF',
        'Mismatch',
      ],
      ['Version', 'The previous version', 'The current version', 'Mismatch'],
      [
        'Date',
        'Around the release of the previous version',
        'The current version came out after that',
        'Mismatch',
      ],
      ['Method', 'The supplier’s self-evaluation. No method stated', '—', 'Unknown'],
      ['Combinations', 'Not stated', 'The supported combinations we set', 'Unknown'],
      [
        'Exclusions',
        'PDF documents, screens in other languages',
        'The Korean confirmation PDF is part of the core task',
        'Mismatch',
      ],
      [
        'Open issues',
        '2 known problems. No deadline for improvement',
        'Whether those 2 remain in the current version is not known',
        'Unknown',
      ],
      ['Improvement deadline', 'Not stated', 'A deadline must go into the contract', 'Mismatch'],
      [
        'Contact, escalation',
        'A general enquiry address',
        'A named contact point and a path to escalate when a deadline is missed are needed',
        'Mismatch',
      ],
    ],
    answer:
      'None. Six items are a mismatch and three are unknown. That does not mean the report is false. A report speaks only about the target that document states. About the embed and PDF we use, it says nothing.',
    request:
      'There are two next actions. Ask the supplier for material covering the current embed and the confirmation PDF, the evaluation method and combinations, and improvement deadlines for the open issues. And while waiting for the answer, check directly on our side.',
    directCaption: 'Conditions to check directly on the real integration',
    directHead: ['Target', 'Condition to check'],
    direct: [
      [
        'Embed: entering content',
        'The first control of the widget can be reached by keyboard from the content of our screen',
      ],
      ['Embed: frame title', 'The frame has a title that tells its purpose'],
      [
        'Embed: entering, leaving, returning',
        'Goes into the frame, comes out, and after registration returns to a predictable place on our screen',
      ],
      [
        'Embed: error recovery',
        'On input errors and timeouts, the error can be found and retried. What was entered remains',
      ],
      [
        'Confirmation PDF: title, language',
        'There is a document title and the document language is set to Korean',
      ],
      [
        'Confirmation PDF: reading order, tables, links',
        'Reading order matches the visible order, tables have headers, and the purpose of links can be told',
      ],
      [
        'Equivalent HTML information',
        'The same information as the confirmation is on a web screen too, and it is as current as the PDF',
      ],
    ],
    directNote:
      'This table is a list of conditions to check. This page checked none of them, because the widget and PDF are fictional. When actually checking, write for each condition the build, combination, date, and result.',
    calloutTitle: 'The supplier’s answer is one piece of evidence',
    callout:
      'Even if the supplier answers “the current version is fine too”, the integrated product has not passed. The supplier can speak for its own product; the result of attaching it to our screen is ours to check. Keep the answer as one piece of evidence with its source and date, apart from the records of direct checking.',
  },
};

export const ScopeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.scope.id}>
      <DocH2 {...toc.scope} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <p>{c.request}</p>
      <DocTable caption={c.directCaption} head={c.directHead} rows={c.direct} />
      <p>{c.directNote}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
