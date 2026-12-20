import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocH3, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '상황 기록은 가상의 관찰자가 화면을 보며 시점별로 적은 교육용 기록입니다. 네트워크 기록도, 보조기술로 들은 결과도 아닙니다. 적힌 것은 한 일과 그때 화면에 보인 것뿐입니다. 두 기록 모두 펼쳐서 읽고, 닫았다가 다시 펼쳐도 내용은 같습니다.',
    metaCaption: '두 기록의 공통 조건 (가상)',
    metaHead: ['항목', '내용'],
    meta: [
      ['화면 버전', 'BK-23 교육용 화면 0.1'],
      ['역할', '신청자 P03'],
      ['데이터', '‘기록 워크숍’ R17 오전 10시, R18 오후 2시'],
      ['기기 · 브라우저 · 보조기술', '기록에 없음'],
    ],
    oneTitle: '상황 기록 1: 회차 찾기',
    oneSummary: '상황 기록 1 보기',
    oneCaption: '상황 기록 1: 회차 찾기 (가상의 관찰 기록)',
    head: ['시점', '한 일 · 일어난 일', '그때 화면에 보인 것'],
    one: [
      ['1', '회차 찾기 화면을 엶', '시간대 선택: 전체. 목록: R17 오전 10시, R18 오후 2시'],
      ['2', '시간대에서 ‘오전’을 고름 (요청 A)', '시간대 선택: 오전. 목록은 시점 1과 같음'],
      ['3', '곧바로 ‘오후’를 고름 (요청 B)', '시간대 선택: 오후. 목록은 시점 1과 같음'],
      ['4', '요청 B의 결과가 도착함', '시간대 선택: 오후. 목록: R18 오후 2시'],
      ['5', '요청 A의 결과가 도착함', '시간대 선택: 오후. 목록: R17 오전 10시'],
    ],
    twoTitle: '상황 기록 2: 신청과 제출',
    twoSummary: '상황 기록 2 보기',
    twoCaption: '상황 기록 2: 신청과 제출 (가상의 관찰 기록)',
    two: [
      ['1', 'R18을 고르고 신청 방식에서 ‘현장’을 고름', '회차: R18 오후 2시. 신청 방식: 현장'],
      ['2', '검토 화면으로 감', '검토 내용: 기록 워크숍, 오후 2시, 현장'],
      ['3', '제출함', '“신청을 접수하지 못했습니다.”라는 글'],
      ['4', '수정 화면으로 돌아옴', '회차: R18 오후 2시. 신청 방식: 빈칸'],
    ],
    factsTitle: '기록에서 고를 것',
    facts:
      '두 기록에서 관찰 사실만 골라 적어 보세요. 예를 들어 기록 1의 시점 5는 “시간대 선택은 오후인데 목록은 오전 회차”이고, 기록 2의 시점 4는 “앞서 고른 ‘현장’이 빈칸”입니다. 왜 그렇게 됐는지는 이 기록만으로 알 수 없습니다.',
    calloutTitle: '기록에 없는 것은 모르는 것입니다',
    callout:
      '초점이 어디에 있었는지, 바뀐 내용이 어떻게 알려졌는지, 다른 기기에서도 같은지는 이 기록에 없습니다. 없는 칸을 짐작으로 채우지 않고, 계획에서 확인할 항목으로 옮깁니다.',
  },
  en: {
    intro:
      'A situation record is a teaching record that a fictional observer wrote, point by point, while watching the screen. It is not a network log, and not what was heard through assistive technology. It holds only what was done and what the screen showed at that point. Open both records to read them; closing and opening again shows the same content.',
    metaCaption: 'Conditions the two records share (fictional)',
    metaHead: ['Item', 'Content'],
    meta: [
      ['Screen version', 'BK-23 teaching screen 0.1'],
      ['Role', 'Applicant P03'],
      ['Data', '“Records Workshop” R17 at 10 a.m., R18 at 2 p.m.'],
      ['Device, browser, assistive technology', 'Not in the records'],
    ],
    oneTitle: 'Situation record 1: finding a session',
    oneSummary: 'Show situation record 1',
    oneCaption: 'Situation record 1: finding a session (fictional observation record)',
    head: ['Point', 'What was done or happened', 'What the screen showed then'],
    one: [
      [
        '1',
        'Opened the session search screen',
        'Time of day: All. List: R17 at 10 a.m., R18 at 2 p.m.',
      ],
      [
        '2',
        'Chose “Morning” for time of day (request A)',
        'Time of day: Morning. List same as point 1',
      ],
      [
        '3',
        'Chose “Afternoon” right away (request B)',
        'Time of day: Afternoon. List same as point 1',
      ],
      ['4', 'The result of request B arrived', 'Time of day: Afternoon. List: R18 at 2 p.m.'],
      ['5', 'The result of request A arrived', 'Time of day: Afternoon. List: R17 at 10 a.m.'],
    ],
    twoTitle: 'Situation record 2: registration and submission',
    twoSummary: 'Show situation record 2',
    twoCaption: 'Situation record 2: registration and submission (fictional observation record)',
    two: [
      [
        '1',
        'Chose R18 and chose “On site” for registration method',
        'Session: R18 at 2 p.m. Registration method: On site',
      ],
      ['2', 'Went to the review screen', 'Review: Records Workshop, 2 p.m., On site'],
      ['3', 'Submitted', 'The text “We could not receive your registration.”'],
      ['4', 'Came back to the editing screen', 'Session: R18 at 2 p.m. Registration method: empty'],
    ],
    factsTitle: 'What to pick from the records',
    facts:
      'Pick out only the observed facts from the two records. For example, point 5 of record 1 is “time of day is Afternoon but the list is the morning session”, and point 4 of record 2 is “the ‘On site’ chosen earlier is empty”. Why that happened cannot be known from these records alone.',
    calloutTitle: 'What is not in the record is unknown',
    callout:
      'Where focus was, how the change was made known, and whether it is the same on another device are not in these records. Do not fill a missing cell by guessing; move it to the plan as an item to check.',
  },
};

const disclosure = 'rounded-sm border border-stroke-light p-md';
const summary = 'cursor-pointer font-semiBold text-text-default';

export const RecordsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.records.id}>
      <DocH2 {...toc.records} />
      <p>{c.intro}</p>
      <DocTable caption={c.metaCaption} head={c.metaHead} rows={c.meta} />
      <DocH3>{c.oneTitle}</DocH3>
      <details className={disclosure}>
        <summary className={summary}>{c.oneSummary}</summary>
        <DocTable caption={c.oneCaption} head={c.head} rows={c.one} />
      </details>
      <DocH3>{c.twoTitle}</DocH3>
      <details className={disclosure}>
        <summary className={summary}>{c.twoSummary}</summary>
        <DocTable caption={c.twoCaption} head={c.head} rows={c.two} />
      </details>
      <DocH3>{c.factsTitle}</DocH3>
      <p>{c.facts}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
