import type { DocReference } from '@it-tech-blog/ui';
import { same } from '@it-tech-blog/ui';

import { understanding, wcag22 } from '@/components/shared/wcag';

/** 22장 근거를 공식 원문에서 확인한 날. */
const CHECKED = { ko: '2026-12-20 확인', en: 'checked 2026-12-20' };

const ref = (
  href: string,
  source: string,
  title: string,
  ko: string,
  en: string,
): DocReference => ({
  href,
  source: same(source),
  title: same(title),
  note: { ko: `${ko} (${CHECKED.ko})`, en: `${en} (${CHECKED.en})` },
});

/** 22장이 인용하는 문서. 규범(WCAG)과 안내 문서, 한 기관의 운영 사례를 note에 구분해 적는다. */
export const SOURCES = {
  involvingUsers: ref(
    'https://www.w3.org/WAI/test-evaluate/involving-users/',
    'W3C WAI',
    'Involving Users in Evaluating Web Accessibility',
    '안내 문서. 2024-04-30 갱신',
    'Guidance; updated 30 April 2024',
  ),
  govukSessions: ref(
    'https://www.gov.uk/service-manual/user-research/running-research-sessions-with-people-with-disabilities',
    'GOV.UK Service Manual',
    'Running research sessions with disabled people',
    '영국 정부의 운영 안내. 2017-10-03 게시. 다른 지역의 법적 요구가 아님',
    'UK government operating guidance; published 3 October 2017. Not a legal requirement elsewhere',
  ),
  govukConsent: ref(
    'https://www.gov.uk/service-manual/user-research/getting-users-consent-for-research',
    'GOV.UK Service Manual',
    'Getting informed consent for user research',
    '영국 정부의 운영 안내. 2018-11-05 갱신. 다른 지역의 법적 요구가 아님',
    'UK government operating guidance; last updated 5 November 2018. Not a legal requirement elsewhere',
  ),
  govukPrivacy: ref(
    'https://www.gov.uk/service-manual/user-research/managing-user-research-data-participant-privacy',
    'GOV.UK Service Manual',
    'Managing user research data and participant privacy',
    '영국 정부의 운영 안내. 2018-11-05 게시. 보관 기간 등은 그 기관의 예시',
    'UK government operating guidance; published 5 November 2018. Retention periods and the like are that body’s examples',
  ),
  dfeIncentives: ref(
    'https://user-research.education.gov.uk/guidance/incentives-26',
    'Department for Education (UK)',
    'Using incentives',
    '한 부처 내부의 운영 사례. 쪽에 날짜 표시 없음. 금액과 절차는 그 부처에만 해당',
    'One department’s internal practice; the page shows no date. Amounts and procedures apply to that department only',
  ),
  vpat: ref(
    'https://www.itic.org/voluntary-product-accessibility-template-vpat/',
    'ITI',
    'Voluntary Product Accessibility Template (VPAT)',
    '서식을 내는 단체의 안내. 최신 서식 VPAT 2.5Rev (2025-04). 표준이 아님',
    'Guidance from the body that issues the template; latest template VPAT 2.5Rev (April 2025). Not a standard',
  ),
  statements: ref(
    'https://www.w3.org/WAI/planning/statements/',
    'W3C WAI',
    'Developing an Accessibility Statement',
    '안내 문서. 2021-03-11 갱신',
    'Guidance; updated 11 March 2021',
  ),
  conformanceClaims: ref(
    wcag22('conformance-claims'),
    'W3C',
    'WCAG 2.2 — 5.3 Conformance Claims (Optional)',
    '규범. W3C 권고 2024-12-12판',
    'Normative; W3C Recommendation, 12 December 2024',
  ),
  consistentHelp: ref(
    understanding('consistent-help'),
    'W3C WAI',
    'Understanding SC 3.2.6: Consistent Help',
    '해설 문서. 성공 기준은 Level A. 2026-11-16 갱신',
    'Explanatory document; the success criterion is Level A. Updated 16 November 2026',
  ),
  contacting: ref(
    'https://www.w3.org/WAI/teach-advocate/contact-inaccessible-websites/',
    'W3C WAI',
    'Contacting Organizations about Inaccessible Websites',
    '안내 문서. 링크 2024-04-19 갱신, 내용 2017-07-27 갱신',
    'Guidance; links updated 19 April 2024, content updated 27 July 2017',
  ),
  sustain: ref(
    'https://www.w3.org/WAI/planning-and-managing/sustain/',
    'W3C WAI',
    'Planning and Managing Web Accessibility — Sustain',
    '안내 문서. 2016-03-31 갱신',
    'Guidance; updated 31 March 2016',
  ),
};
